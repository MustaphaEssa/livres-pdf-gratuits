"use client";

import { useI18n } from "@/components/i18n-provider";
import { fmt } from "@/i18n/format";
import {
  useState,
  useRef,
  useEffect,
  useCallback,
  useMemo,
  memo,
  forwardRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { Document, Page, pdfjs } from "react-pdf";
import HTMLFlipBook from "react-pageflip";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Loader2,
  X,
  BookOpen,
  PanelLeft,
  Download,
  Maximize2,
  Minimize2,
  Bookmark,
  Volume2,
  VolumeX,
  Type,
  Search,
  RotateCcw,
} from "lucide-react";
import { isSignedIn, onReadingChange } from "@/lib/reading-progress";
import { useReaderSettings, ZOOM_STEPS, TEXT_SIZES, type ReaderLayout, type ReaderZoom } from "./reader/settings";
import { SettingsPanel } from "./reader/settings-panel";
import {
  TextView,
  isGeneratedPdf,
  lastTextPage,
  hasUsableText,
  firstContentPage,
  type PdfTextInfo,
} from "./reader/text-view";
import { Sidebar, type SidebarTab } from "./reader/sidebar";
import { useBookmarks } from "./reader/bookmarks";
import { playPageSound, unlockPageSound } from "./reader/page-sound";
import { useWakeLock, wakeLockSupported } from "./reader/wake-lock";
import { RTL_LANGS } from "@/lib/languages";
import { EndScreen } from "./reader/end-screen";
import type { CoverBook } from "@/components/design/book-cover";

// Le typage strict de react-pageflip exige toutes les props ; on l'assouplit.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const FlipBook = HTMLFlipBook as any;

// Worker servi localement depuis /public (copié depuis pdfjs-dist)
pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

const PDF_OPTIONS = {
  standardFontDataUrl: "/standard_fonts/",
  disableStream: false,
  disableAutoFetch: false,
};

const MAX_WIDTH = 920; // largeur max d'UNE page ajustée (lecture confortable)
const FLIP_STYLE = {}; // objet stable : react-pageflip est mémoïsé sur ses props
const FLIP_KEEP = 12; // pages gardées en image de part et d'autre de la page courante
// Le livre animé ne reçoit qu'une fenêtre de pages autour de la page courante (qui
// avance avec la lecture) : il reste léger quelle que soit la longueur du livre.
// Recentrer la fenêtre reconstruit le livre (à-coup visible) : une fenêtre large le fait
// rarement (toutes les ~10 doubles pages au lieu de toutes les 2). Les pages hors de
// FLIP_KEEP ne sont que des cadres vides : 30 pages restent légères.
const FLIP_WINDOW = 30;
const FLIP_BACK = 6; // pages gardées avant la page courante après un recentrage
const HINT_KEY = "reader:flipHint";
const RENDER_AHEAD = 2; // pages dessinées au-delà de l'écran (défilement continu)
const PT_TO_PX = 4 / 3; // 100 % = taille réelle (1 pt PDF = 4/3 px CSS)
// Page voisine dessinée en coulisse : invisible et sans place. Pas de position hors écran :
// en écriture de droite à gauche (interface arabe), elle créait un défilement de 100 000 px.
const HIDDEN_PAGE = { position: "absolute", top: 0, left: 0, width: 0, height: 0, overflow: "hidden", visibility: "hidden" } as const;

interface PdfViewerProps {
  pdfUrl: string;
  title: string;
  author?: string;
  /** Identifiant du livre (marque-pages propres à chaque livre) */
  slug?: string;
  /** Langue du livre : sens de lecture inversé pour l'arabe, l'hébreu… */
  language?: string | null;
  /** Lien « Signaler des pages manquantes ou floues » (mailto) */
  reportHref?: string;
  onClose: () => void;
  initialPage?: number;
  /** Première ouverture du livre (ni lien #page=N ni reprise) : on saute les pages
   *  d'avertissement de Google Livres pour ouvrir sur le livre lui-même. */
  freshStart?: boolean;
  /** Livres proposés à la fin du livre (même auteur, puis livres proches) */
  endBooks?: CoverBook[];
  onPageChange?: (page: number, total: number) => void;
}

/**
 * Premier index (0-based) de la fenêtre du livre animé pour l'index courant `c`.
 * 0 = début du livre (couverture seule). Sinon index impair : la fenêtre commence
 * par une page de gauche, comme 2–3, 4–5… dans un livre ouvert.
 */
function flipBaseFor(c: number) {
  if (c < FLIP_WINDOW - 4) return 0;
  let b = c - FLIP_BACK;
  if (b % 2 === 0) b -= 1;
  return Math.max(1, b);
}

// Préférence système « réduire les animations »
function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Cache des pages rendues en image pour le livre animé. Chaque page s'y abonne
// elle-même : l'arrivée d'une image ne re-rend pas le livre.
type ImageStore = ReturnType<typeof createImageStore>;
function createImageStore() {
  const map = new Map<number, string>();
  const subs = new Set<() => void>();
  const emit = () => subs.forEach((f) => f());
  return {
    get: (n: number) => map.get(n),
    has: (n: number) => map.has(n),
    keys: () => [...map.keys()],
    set(n: number, url: string) {
      const old = map.get(n);
      if (old) URL.revokeObjectURL(old);
      map.set(n, url);
      emit();
    },
    delete(n: number) {
      const url = map.get(n);
      if (!url) return;
      URL.revokeObjectURL(url);
      map.delete(n);
      emit();
    },
    clear() {
      map.forEach((u) => URL.revokeObjectURL(u));
      map.clear();
      emit();
    },
    subscribe(f: () => void) {
      subs.add(f);
      return () => {
        subs.delete(f);
      };
    },
  };
}

// Page du livre animé. page-flip réécrit le style de l'élément racine : la taille et
// l'ombre de reliure sont donc portées par un élément intérieur.
const FlipPage = memo(
  forwardRef<
    HTMLDivElement,
    { n: number; w: number; h: number; store: ImageStore; alt: string; side: "left" | "right" | null }
  >(function FlipPage({ n, w, h, store, alt, side }, ref) {
    const src = useSyncExternalStore(
      store.subscribe,
      () => store.get(n),
      () => undefined
    );
    return (
      <div ref={ref} className="bg-white">
        <div className="rd-page relative overflow-hidden bg-white" style={{ width: w, height: h }}>
          {n === 0 ? null : src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} alt={alt} draggable={false} decoding="async" style={{ width: w, height: h, display: "block" }} />
          ) : (
            <div className="flex h-full items-center justify-center text-[#c9bfae]">
              <Loader2 className="h-5 w-5 animate-spin" />
            </div>
          )}
          {/* Ombre de reliure : creux du livre côté pli */}
          {side && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0"
              style={
                side === "left"
                  ? { right: 0, width: "14%", background: "linear-gradient(to left, rgba(20,20,30,.22), rgba(20,20,30,.06) 35%, transparent)" }
                  : { left: 0, width: "14%", background: "linear-gradient(to right, rgba(20,20,30,.22), rgba(20,20,30,.06) 35%, transparent)" }
              }
            />
          )}
        </div>
      </div>
    );
  })
);

/**
 * Lecteur PDF immersif.
 * - Dispositions : défilement continu (seules les pages à l'écran sont dessinées),
 *   une page, deux pages (couverture seule puis 2–3, 4–5…), ou livre animé (Feuilleter).
 * - Panneau latéral (miniatures virtualisées, sommaire, marque-pages), panneau
 *   « Paramètres de lecture » (disposition, couleur de page, taille…), zoom, plein écran.
 */
export function PdfViewer({
  pdfUrl,
  title,
  author,
  slug,
  language,
  reportHref,
  onClose,
  initialPage = 1,
  freshStart = false,
  endBooks = [],
  onPageChange,
}: PdfViewerProps) {
  const { t } = useI18n();
  const rootRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(Math.max(1, initialPage));
  const [pageInput, setPageInput] = useState(String(Math.max(1, initialPage)));
  // Préférences (disposition, couleur de page, taille…) communes à tous les livres
  const { settings, update, saveFailed, dismissSaveError } = useReaderSettings();
  const signedIn = useSyncExternalStore(onReadingChange, isSignedIn, () => null);
  const [panel, setPanel] = useState(false);
  const { bookmarks, toggle: toggleBookmark } = useBookmarks(slug);
  const [vw, setVw] = useState(() => window.innerWidth);
  const [area, setArea] = useState({ w: 0, h: 0 });
  const [dpr, setDpr] = useState(1);
  const [sidebar, setSidebar] = useState(false);
  const [tab, setTab] = useState<SidebarTab>("pages");
  const [hasOutline, setHasOutline] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0); // nouvel essai d'ouverture du PDF
  const autoRetried = useRef(false);
  const [loadPct, setLoadPct] = useState<number | null>(null); // chargement du fichier, en %
  const [endOpen, setEndOpen] = useState(false); // fin du livre (modes paginés)
  const [searchQuery, setSearchQuery] = useState("");
  // Écran tactile : toucher le centre masque / affiche les barres (lecture immersive)
  const [bars, setBars] = useState(true);
  const [touch] = useState(() => window.matchMedia("(pointer: coarse)").matches);
  const [aspect, setAspect] = useState(1.414); // hauteur/largeur d'une page (A4 par défaut)
  const [natW, setNatW] = useState(595); // largeur naturelle d'une page, en points PDF (A4)
  const pdfDocRef = useRef<import("pdfjs-dist").PDFDocumentProxy | null>(null);

  // Valeurs courantes lues par des callbacks stables (react-pageflip, file de rendu, défilement)
  const numPagesRef = useRef(0);
  numPagesRef.current = numPages;
  const pageNumberRef = useRef(pageNumber);
  pageNumberRef.current = pageNumber;
  const onPageChangeRef = useRef(onPageChange);
  onPageChangeRef.current = onPageChange;

  // Téléchargement : même adresse que la fiche (compté, protégé contre les abus)
  const downloadHref = slug ? `/livre/${slug}/telecharger` : pdfUrl;
  const mobile = vw < 640; // barre d'outils réduite, réglages en panneau du bas
  const narrow = vw < 768; // pas de double page : une seule page à la fois
  // ---------- Mode texte ----------
  const [textInfo, setTextInfo] = useState<PdfTextInfo | null>(null);
  // Téléphone, tenu droit ou couché (décidé à l'ouverture : tourner l'écran ne change rien)
  const [phone] = useState(
    () => window.innerWidth < 640 || (window.innerHeight < 500 && window.matchMedia("(pointer: coarse)").matches)
  );
  // Sans choix du lecteur : pour les livres au texte fiable (PDF générés par le site), sur
  // tous les écrans : leur mise en page imprimée donne un texte minuscule en « page entière »
  const textOn = !!textInfo?.hasText && (settings.textMode ?? textInfo.clean);
  const textPending = !textInfo && settings.textMode === true;
  const canSearch = !!textInfo?.hasText; // recherche : PDF avec du texte
  const [textJump, setTextJump] = useState(0); // nouveau saut : le texte repart de la page voulue
  // Deux pages côte à côte demandent de la place : une seule sur petit écran
  const layout: ReaderLayout = textOn
    ? "scroll"
    : settings.layout === "double" && narrow
      ? "single"
      : settings.layout;
  const flip = !textOn && settings.flip;
  const paged = layout !== "scroll";
  // Livre en arabe, hébreu, persan, ourdou : on lit de droite à gauche
  const rtl = !!language && RTL_LANGS.has(language.toLowerCase().slice(0, 2));
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
  const canWakeLock = wakeLockSupported();
  useWakeLock(settings.wakeLock && canWakeLock);

  useEffect(() => {
    setDpr(Math.min(2, window.devicePixelRatio || 1));
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Mesure la zone de lecture via ref de rappel : react-pdf masque ses enfants
  // tant que le PDF n'est pas chargé, donc l'élément n'apparaît qu'ensuite.
  const roRef = useRef<ResizeObserver | null>(null);
  const setAreaNode = useCallback((el: HTMLDivElement | null) => {
    areaRef.current = el;
    roRef.current?.disconnect();
    if (!el) return;
    const measureArea = () => setArea({ w: el.clientWidth, h: el.clientHeight });
    measureArea();
    const ro = new ResizeObserver(measureArea);
    ro.observe(el);
    roRef.current = ro;
    el.focus({ preventScroll: true }); // flèches du clavier actives tout de suite
  }, []);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onFs = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFs);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("fullscreenchange", onFs);
    };
  }, []);

  const cols = layout === "double" ? 2 : 1;
  const small = area.w > 0 && area.w < 640;
  const pad = small ? 24 : 48; // marge intérieure de la zone (p-3 / p-6), deux côtés
  const gap = small ? 12 : 24; // espace entre deux pages / deux rangées

  // Largeur de rendu d'UNE page : page entière, largeur, ou pourcentage
  const zoom = settings.zoom;
  const pageWidth = useMemo(() => {
    if (typeof zoom === "number") return Math.max(120, Math.round(natW * PT_TO_PX * (zoom / 100)));
    const gutter = cols === 2 ? gap : 0;
    const avail = (area.w || MAX_WIDTH) - pad - gutter;
    const base =
      zoom === "width"
        ? Math.min(avail / cols, MAX_WIDTH)
        : Math.min(((area.h || 800) - pad) / aspect, avail / cols, MAX_WIDTH);
    return Math.max(160, Math.floor(base));
  }, [area, cols, zoom, natW, aspect, pad, gap]);
  const slotH = Math.round(pageWidth * aspect);
  const rowH = slotH + gap;

  // ---------- Pages par écran ----------
  // Défilement et une page : une page par rangée ; deux pages : la couverture seule,
  // puis 2–3, 4–5…
  const rows = useMemo(() => {
    if (!numPages) return [] as number[][];
    if (layout !== "double") return Array.from({ length: numPages }, (_, i) => [i + 1]);
    const r: number[][] = [[1]];
    for (let p = 2; p <= numPages; p += 2) r.push(p + 1 <= numPages ? [p, p + 1] : [p]);
    return r;
  }, [numPages, layout]);
  const rowOf = useCallback((p: number) => (layout === "double" ? (p <= 1 ? 0 : Math.floor(p / 2)) : p - 1), [layout]);
  const [range, setRange] = useState<[number, number]>([0, 2]);

  const syncPage = useCallback((p: number) => {
    setPageNumber(p);
    setPageInput(String(p));
    onPageChangeRef.current?.(p, numPagesRef.current);
  }, []);

  // Défilement continu : rangées à dessiner + page courante d'après la position
  // Mode texte demandé mais pas encore décidé : les pages ne sont pas encore affichées
  const textPendingRef = useRef(textPending);
  textPendingRef.current = textPending;
  const measure = useCallback(() => {
    const el = areaRef.current;
    // Sans pages à l'écran, la position lue (0) ferait croire à la page 1 et écraserait
    // la page où le lecteur s'était arrêté
    if (!el || !rows.length || textPendingRef.current) return;
    const top = el.scrollTop - pad / 2;
    const first = Math.max(0, Math.floor(top / rowH) - RENDER_AHEAD);
    const last = Math.min(rows.length - 1, Math.floor((top + el.clientHeight) / rowH) + RENDER_AHEAD);
    setRange((r) => (r[0] === first && r[1] === last ? r : [first, last]));
    const probe = top + Math.min(el.clientHeight * 0.4, rowH * 0.5);
    const cur = Math.max(0, Math.min(rows.length - 1, Math.floor(probe / rowH)));
    const p = rows[cur][0];
    if (p !== pageNumberRef.current) syncPage(p);
  }, [rows, rowH, pad, syncPage]);

  const scrollRaf = useRef(0);
  const onScroll = useCallback(() => {
    if (scrollRaf.current) return;
    scrollRaf.current = requestAnimationFrame(() => {
      scrollRaf.current = 0;
      measure();
    });
  }, [measure]);

  // ---------- Livre animé (Feuilleter) ----------
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const flipRef = useRef<any>(null);
  // Le livre animé avance de position en position (« slot »). De gauche à droite :
  // slot s = page s + 1. De droite à gauche, l'ordre est inversé (page 1 en dernier) et
  // une page blanche cale le début si besoin, pour garder la couverture seule et les
  // doubles pages 2–3, 4–5… (page paire à droite).
  const slots = rtl ? numPages + (numPages % 2) : numPages;
  const slotsRef = useRef(slots);
  slotsRef.current = slots;
  const rtlRef = useRef(rtl);
  rtlRef.current = rtl;
  const pageAt = useCallback((s: number) => {
    const p = rtlRef.current ? slotsRef.current - s : s + 1;
    return p >= 1 && p <= numPagesRef.current ? p : 0;
  }, []);
  const slotOf = useCallback((p: number) => (rtlRef.current ? slotsRef.current - p : p - 1), []);
  /** Pages visibles pour un slot (deux en livre ouvert, sauf la couverture). */
  const pagesAtSlot = useCallback(
    (s: number, portrait: boolean) => {
      if (portrait || s === 0) return [pageAt(s)].filter(Boolean);
      const left = s % 2 === 1 ? s : s - 1;
      return [pageAt(left), left + 1 < slotsRef.current ? pageAt(left + 1) : 0].filter(Boolean).sort((a, b) => a - b);
    },
    [pageAt]
  );
  const flipCurRef = useRef(0); // slot affiché
  const [flipBase, setFlipBase] = useState(0); // premier index global de la fenêtre
  const flipBaseRef = useRef(0);
  flipBaseRef.current = flipBase;
  const flippingRef = useRef(false); // animation en cours : on ne rend rien
  // Livre en reconstruction (fenêtre recentrée) : un appui pendant ce temps est gardé et
  // joué dès que le nouveau livre est prêt, au lieu d'être perdu
  const rebuildingRef = useRef(false);
  const pendingFlipRef = useRef<"next" | "prev" | null>(null);
  const markRebuilding = () => {
    rebuildingRef.current = true;
    // Sécurité : si le nouveau livre ne signale pas qu'il est prêt, on n'attend pas plus
    setTimeout(() => {
      if (!rebuildingRef.current) return;
      rebuildingRef.current = false;
      runPendingFlipRef.current();
    }, 1500);
  };
  const runPendingFlipRef = useRef<() => void>(() => {});
  const [store] = useState(createImageStore);
  const [hint, setHint] = useState(false);

  // Dimensions d'une page : livre ouvert (deux pages) si la place le permet et que la
  // disposition n'est pas « Une page », sinon une seule page. Le zoom agrandit le livre.
  const flipLayout = useMemo(() => {
    const aw = area.w || 900;
    const ah = area.h || 800;
    const landW = Math.floor(Math.min((aw - pad) / 2, (ah - pad) / aspect));
    const portrait = layout === "single" || aw < 768 || landW < 260;
    let w = portrait ? Math.floor(Math.min(aw - pad, (ah - pad) / aspect)) : landW;
    if (zoom === "width") w = Math.floor(portrait ? aw - pad : (aw - pad) / 2);
    else if (typeof zoom === "number") w = Math.round(natW * PT_TO_PX * (zoom / 100));
    w = Math.max(120, w);
    return { w, h: Math.floor(w * aspect), portrait };
  }, [area, aspect, pad, layout, zoom, natW]);
  const flipW = flipLayout.w;
  const flipLen = Math.max(0, Math.min(FLIP_WINDOW, slots - flipBase));
  const flipPortraitRef = useRef(flipLayout.portrait);
  flipPortraitRef.current = flipLayout.portrait;

  // File de rendu : une page à la fois, la plus proche d'abord, jamais pendant
  // une animation. Image JPEG via toBlob (asynchrone, ne bloque pas l'animation).
  const genRef = useRef(0);
  const pumpingRef = useRef(false);
  const failedRef = useRef<Set<number>>(new Set());
  const pump = useCallback(async () => {
    if (pumpingRef.current) return;
    pumpingRef.current = true;
    const gen = genRef.current;
    try {
      for (;;) {
        const pdf = pdfDocRef.current;
        const total = numPagesRef.current;
        if (!pdf || !total || flippingRef.current || gen !== genRef.current) break;
        const cur = pagesAtSlot(flipCurRef.current, flipPortraitRef.current)[0] || pageNumberRef.current;
        // Libère les pages éloignées
        for (const k of store.keys()) if (Math.abs(k - cur) > FLIP_KEEP) store.delete(k);
        // Pages affichées, puis les suivantes (on lit vers l'avant), puis les précédentes
        const wanted = [cur, cur + 1, cur + 2, cur - 1, cur + 3, cur + 4, cur - 2, cur + 5, cur + 6, cur + 7, cur + 8, cur - 3];
        const n = wanted.find((p) => p >= 1 && p <= total && !store.has(p) && !failedRef.current.has(p));
        if (!n) break;
        try {
          const page = await pdf.getPage(n);
          const base = page.getViewport({ scale: 1 });
          // 1,5× suffit pour une page nette et coûte ~2× moins qu'un rendu 2× (scans lourds)
          const vp = page.getViewport({ scale: (flipW * Math.min(1.5, dpr)) / base.width });
          const canvas = document.createElement("canvas");
          canvas.width = Math.ceil(vp.width);
          canvas.height = Math.ceil(vp.height);
          const ctx = canvas.getContext("2d");
          if (!ctx) break;
          await page.render({ canvasContext: ctx, viewport: vp }).promise;
          const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.85));
          canvas.width = canvas.height = 0; // libère la mémoire du canvas
          page.cleanup();
          if (gen !== genRef.current) break;
          if (blob) store.set(n, URL.createObjectURL(blob));
          else failedRef.current.add(n);
        } catch {
          failedRef.current.add(n);
        }
        await new Promise((r) => setTimeout(r, 0)); // rend la main au navigateur
      }
    } finally {
      pumpingRef.current = false;
      // Taille changée pendant un rendu : la file a été interrompue, on la relance
      if (gen !== genRef.current) setTimeout(() => pumpRef.current(), 0);
    }
  }, [store, flipW, dpr, pagesAtSlot]);
  const pumpRef = useRef(pump);
  pumpRef.current = pump;

  // Nouvelle taille de page : on repart d'un cache vide à la bonne résolution
  useEffect(() => {
    genRef.current++;
    failedRef.current.clear();
    store.clear();
    if (flip) pump();
  }, [flip, flipW, dpr, numPages, store, pump]);
  useEffect(() => () => store.clear(), [store]);

  // Callbacks stables : react-pageflip ne se reconstruit pas à chaque page tournée
  const onFlip = useCallback(
    (e: { data: number }) => {
      flipCurRef.current = flipBaseRef.current + e.data;
      const pages = pagesAtSlot(flipCurRef.current, flipPortraitRef.current);
      syncPage(pages[0] || numPagesRef.current);
      setHint(false);
    },
    [syncPage, pagesAtSlot]
  );
  const onFlipState = useCallback(
    (e: { data: string }) => {
      flippingRef.current = e.data !== "read";
      if (flippingRef.current) return;
      pump();
      // Près du bord de la fenêtre : on la recentre (le livre se reconstruit sur
      // les mêmes pages, à la même place)
      const base = flipBaseRef.current;
      const len = Math.min(FLIP_WINDOW, slotsRef.current - base);
      const local = flipCurRef.current - base;
      if ((local < 2 && base > 0) || (local > len - 4 && base + len < slotsRef.current)) {
        const next = flipBaseFor(flipCurRef.current);
        if (next !== base) {
          markRebuilding();
          setFlipBase(next);
          return;
        }
      }
      runPendingFlip();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pump]
  );
  /** Joue l'appui gardé pendant une animation ou une reconstruction du livre. */
  const runPendingFlip = useCallback(() => {
    const dir = pendingFlipRef.current;
    if (!dir) return;
    const pf = flipRef.current?.pageFlip();
    if (!pf || flippingRef.current || rebuildingRef.current) return;
    pendingFlipRef.current = null;
    try {
      if (dir === "next") pf.flipNext();
      else pf.flipPrev();
    } catch {
      /* ignore */
    }
  }, []);
  runPendingFlipRef.current = runPendingFlip;
  // Nouveau livre prêt (après un recentrage) : on rejoue l'appui en attente
  const onFlipInit = useCallback(() => {
    rebuildingRef.current = false;
    requestAnimationFrame(() => runPendingFlip());
  }, [runPendingFlip]);
  /** Tourne la page du livre animé, ou garde l'appui si le livre est occupé. */
  const flipTurn = useCallback(
    (dir: "next" | "prev") => {
      const pf = flipRef.current?.pageFlip();
      if (!pf || flippingRef.current || rebuildingRef.current) {
        pendingFlipRef.current = dir;
        return;
      }
      try {
        if (dir === "next") pf.flipNext();
        else pf.flipPrev();
      } catch {
        /* ignore */
      }
    },
    []
  );

  // Pages de la fenêtre : ne changent qu'avec la fenêtre ou la taille, jamais à chaque page
  const flipPages = useMemo(
    () =>
      Array.from({ length: flipLen }, (_, i) => {
        const s = flipBase + i;
        const n = pageAt(s);
        const side = flipLayout.portrait || s === 0 ? null : s % 2 === 1 ? "left" : "right";
        return (
          <FlipPage
            key={s}
            n={n}
            w={flipLayout.w}
            h={flipLayout.h}
            store={store}
            side={side}
            alt={fmt(t.common.page, { n })}
          />
        );
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [flipLen, flipBase, flipLayout.w, flipLayout.h, flipLayout.portrait, store, t.common.page, pageAt, slots]
  );

  // Entrée en mode Feuilleter : le livre s'ouvre à la page en cours
  const flipOnRef = useRef(flip);
  useEffect(() => {
    if (flip && !flipOnRef.current) {
      flipCurRef.current = Math.max(0, slotOf(pageNumberRef.current));
      setFlipBase(flipBaseFor(flipCurRef.current));
      try {
        setHint(!localStorage.getItem(HINT_KEY));
      } catch {
        /* ignore */
      }
    }
    flipOnRef.current = flip;
  }, [flip]);
  // Ouverture directe en mode Feuilleter (préférence enregistrée)
  useEffect(() => {
    if (flip && numPages) {
      flipCurRef.current = Math.max(0, slotOf(pageNumberRef.current));
      setFlipBase(flipBaseFor(flipCurRef.current));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [numPages > 0]);

  /** Feuilleter : en mode défilement, on passe à deux pages (une sur petit écran). */
  const setFlip = useCallback(
    (on: boolean) => {
      if (on && settings.layout === "scroll") update({ flip: true, layout: narrow ? "single" : "double" });
      else update({ flip: on });
    },
    [settings.layout, narrow, update]
  );
  /** Défilement : sans objet en mode Feuilleter, qui est donc coupé. */
  const setLayout = useCallback(
    (l: ReaderLayout) => update(l === "scroll" ? { layout: l, flip: false } : { layout: l }),
    [update]
  );

  const dismissHint = useCallback(() => {
    setHint(false);
    try {
      localStorage.setItem(HINT_KEY, "1");
    } catch {
      /* ignore */
    }
  }, []);

  // ---------- Zoom ----------
  const curPageW = flip ? flipW : pageWidth;
  const zoomPct = Math.round((curPageW / (natW * PT_TO_PX)) * 100);
  const zoomStep = useCallback(
    (dir: 1 | -1) => {
      // Mode texte : le zoom change la taille des caractères
      if (textOn) {
        const sizes = TEXT_SIZES as readonly number[];
        const i = sizes.indexOf(settings.textSize) + dir;
        update({ textSize: sizes[Math.max(0, Math.min(sizes.length - 1, i))] });
        return;
      }
      const steps = ZOOM_STEPS as readonly number[];
      const next =
        dir > 0 ? steps.find((s) => s > zoomPct + 1) : [...steps].reverse().find((s) => s < zoomPct - 1);
      update({ zoom: (next ?? (dir > 0 ? steps[steps.length - 1] : steps[0])) as ReaderZoom });
    },
    [zoomPct, update, textOn, settings.textSize]
  );
  const zoomLabel = typeof zoom === "number" ? `${zoom} %` : zoom === "width" ? t.reader.fitWidth : t.reader.fitPage;

  // ---------- Navigation ----------
  const rowTop = useCallback((r: number) => pad / 2 + r * rowH, [pad, rowH]);

  const goTo = useCallback(
    (n: number) => {
      const total = numPages || n;
      const target = Math.max(1, Math.min(total, n));
      if (flip) {
        const c = Math.max(0, slotOf(target));
        flipCurRef.current = c;
        const base = flipBaseFor(c);
        pendingFlipRef.current = null;
        if (base !== flipBaseRef.current) {
          markRebuilding();
          setFlipBase(base);
        } else {
          try {
            flipRef.current?.pageFlip().turnToPage(c - base);
          } catch {
            /* ignore */
          }
        }
        syncPage(target);
        pump();
        return;
      }
      if (textOn) {
        syncPage(target);
        setTextJump((k) => k + 1);
        return;
      }
      const r = rowOf(target);
      syncPage(rows[r]?.[0] ?? target);
      if (paged) areaRef.current?.scrollTo({ top: 0, left: 0 });
      else areaRef.current?.scrollTo({ top: rowTop(r) - 8 });
    },
    [numPages, flip, textOn, paged, rows, rowOf, rowTop, syncPage, pump, slotOf]
  );

  const curRow = rows.length ? rows[Math.min(rows.length - 1, rowOf(pageNumber))] : [pageNumber];
  // Modes paginés : rangée affichée + rangées voisines dessinées à l'avance (cachées)
  const nearRows = useMemo(() => {
    if (!rows.length) return [] as { n: number; shown: boolean }[];
    const r = Math.min(rows.length - 1, rowOf(pageNumber));
    const out: { n: number; shown: boolean }[] = [];
    for (const rr of [r - 1, r, r + 1]) {
      if (rr < 0 || rr >= rows.length) continue;
      for (const n of rows[rr]) out.push({ n, shown: rr === r });
    }
    return out;
  }, [rows, rowOf, pageNumber]);
  const goPrev = useCallback(() => {
    if (flip) {
      flipTurn(rtl ? "next" : "prev");
      return;
    }
    const r = rowOf(pageNumber);
    goTo(r > 0 ? rows[r - 1][0] : 1);
  }, [flip, rtl, rowOf, pageNumber, rows, goTo, flipTurn]);
  const goNext = useCallback(() => {
    if (flip) {
      // Dernière page déjà visible : fin du livre
      const visible = pagesAtSlot(flipCurRef.current, flipPortraitRef.current);
      if (numPagesRef.current && Math.max(0, ...visible) >= numPagesRef.current) {
        setEndOpen(true);
        return;
      }
      flipTurn(rtl ? "prev" : "next");
      return;
    }
    const r = rowOf(pageNumber);
    if (r + 1 < rows.length) goTo(rows[r + 1][0]);
    else if (paged && rows.length) setEndOpen(true);
  }, [flip, rtl, rowOf, pageNumber, rows, goTo, paged, pagesAtSlot, flipTurn]);
  // Gauche / droite à l'écran : sens du livre
  const goLeft = rtl ? goNext : goPrev;
  const goRight = rtl ? goPrev : goNext;

  // Défilement : place la page courante en haut de l'écran à l'ouverture et quand la
  // taille des pages change ; puis recalcule les rangées visibles.
  useEffect(() => {
    const el = areaRef.current;
    if (textOn || textPending || flip || paged || !el || !rows.length || area.w === 0) return;
    el.scrollTop = rowTop(rowOf(pageNumberRef.current)) - 8;
    measure();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [textOn, textPending, flip, paged, rows, rowH, area.w > 0]);

  // Une / deux pages : la page de gauche d'une double page devient la page courante
  useEffect(() => {
    if (!paged || flip || !rows.length) return;
    const first = rows[rowOf(pageNumberRef.current)]?.[0];
    if (first && first !== pageNumberRef.current) syncPage(first);
  }, [paged, flip, rows, rowOf, syncPage]);

  const restart = useCallback(() => {
    setEndOpen(false);
    goTo(1);
  }, [goTo]);

  const openSearch = useCallback(() => {
    setTab("search");
    setSidebar(true);
    setBars(true);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else rootRef.current?.requestFullscreen?.().catch(() => {});
  }, []);

  // Clavier : ←/→ page, Début/Fin, +/− zoom, 0 page entière, PgPréc/PgSuiv dans la page
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      // Ctrl/⌘ + F : recherche dans le livre (la recherche du navigateur ne voit pas les pages dessinées)
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f" && canSearch) {
        e.preventDefault();
        openSearch();
        return;
      }
      if (el?.closest?.('input, select, textarea, [role="dialog"]')) return;
      if (e.altKey || e.ctrlKey || e.metaKey) return; // laisse Ctrl/⌘ + / − au navigateur
      const area = areaRef.current;
      switch (e.key) {
        case "ArrowLeft":
          e.preventDefault();
          goLeft();
          break;
        case "ArrowRight":
          e.preventDefault();
          goRight();
          break;
        case "Home":
          e.preventDefault();
          goTo(1);
          break;
        case "End":
          e.preventDefault();
          goTo(numPagesRef.current || 1);
          break;
        case "+":
        case "=":
          e.preventDefault();
          zoomStep(1);
          break;
        case "-":
        case "_":
          e.preventDefault();
          zoomStep(-1);
          break;
        case "0":
          e.preventDefault();
          update({ zoom: "page" });
          break;
        case "PageDown":
        case "PageUp":
          if (!area) break;
          e.preventDefault();
          area.scrollBy({ top: (e.key === "PageDown" ? 1 : -1) * area.clientHeight * 0.9 });
          break;
        case " ":
          if (flip) {
            e.preventDefault();
            goNext();
          }
          break;
        case "Escape":
          if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
          else if (sidebar && narrow) setSidebar(false);
          else onClose();
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goLeft, goRight, goNext, goTo, zoomStep, update, onClose, flip, sidebar, narrow, canSearch, openSearch]);

  // Balayage horizontal pour tourner la page (une / deux pages ; le livre animé gère le sien)
  // Toucher simple (écran tactile) : bords gauche / droit = page précédente / suivante en
  // mode page ; centre = masquer / afficher les barres, dans tous les modes.
  const touchRef = useRef<{ x: number; y: number; t: number } | null>(null);
  const onTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length !== 1) return (touchRef.current = null);
    touchRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now() };
  }, []);
  const onTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const start = touchRef.current;
      touchRef.current = null;
      const el = areaRef.current;
      if (!start || !el) return;
      const dx = e.changedTouches[0].clientX - start.x;
      const dy = e.changedTouches[0].clientY - start.y;
      // Toucher bref et immobile, hors bouton ou lien
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10 && Date.now() - start.t < 350) {
        if ((e.target as HTMLElement).closest?.("button, a, input, select, textarea")) return;
        const box = el.getBoundingClientRect();
        const x = (e.changedTouches[0].clientX - box.left) / box.width;
        if (paged && !flip && x < 0.25) goLeft();
        else if (paged && !flip && x > 0.75) goRight();
        // (pas en Feuilleter : le livre animé tourne la page au toucher)
        else if (!flip && x >= 0.25 && x <= 0.75) setBars((v) => !v);
        return;
      }
      if (!paged || flip) return;
      if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      if (el.scrollWidth > el.clientWidth + 2) return; // page zoomée : on la fait glisser
      if (dx < 0) goRight();
      else goLeft();
    },
    [paged, flip, goLeft, goRight]
  );
  // Barres toujours visibles quand un panneau s'ouvre
  useEffect(() => {
    if (panel || sidebar || endOpen) setBars(true);
  }, [panel, sidebar, endOpen]);
  const barsHidden = touch && !bars;

  // Son de page à chaque changement (pas en défilement continu : trop fréquent)
  const soundPageRef = useRef(pageNumber);
  useEffect(() => {
    if (pageNumber === soundPageRef.current) return;
    soundPageRef.current = pageNumber;
    if (settings.sound && (paged || flip) && numPages) playPageSound();
  }, [pageNumber, settings.sound, paged, flip, numPages]);

  // Précharge les pages suivantes (requêtes partielles du PDF)
  useEffect(() => {
    const pdf = pdfDocRef.current;
    if (!pdf || !numPages) return;
    for (let p = pageNumber + 1; p <= Math.min(numPages, pageNumber + 3); p++) pdf.getPage(p).catch(() => {});
  }, [pageNumber, numPages]);

  const progress = numPages > 0 ? (pageNumber / numPages) * 100 : 0;
  // Livre animé : pages du slot de la page courante (deux en livre ouvert)
  const flipShown = flip && numPages ? pagesAtSlot(Math.max(0, slotOf(pageNumber)), flipLayout.portrait) : [];
  const shown = flip ? (flipShown.length ? flipShown : [pageNumber]) : paged ? curRow : [pageNumber];
  const atStart = pageNumber <= 1;
  const pageLabel = shown.length > 1 ? `${shown[0]}–${shown[shown.length - 1]}` : String(shown[0]);
  const atEnd = numPages > 0 && shown[shown.length - 1] >= numPages;
  // Marque-page : sur la page affichée (la première d'une double page)
  const marked = shown.some((p) => bookmarks.includes(p));

  const pageLoader = (
    <div className="flex items-center gap-2 py-24 text-(--rd-muted)">
      <Loader2 className="h-5 w-5 animate-spin" /> {t.reader.loading}
    </div>
  );
  // Ouverture du fichier : pourcentage reçu (utile pour les gros scans)
  const fileLoader = (
    <div className="flex flex-col items-center gap-3 py-24 text-(--rd-muted)">
      <div className="flex items-center gap-2">
        <Loader2 className="h-5 w-5 animate-spin" /> {t.reader.loading}
        {loadPct !== null && <span className="tabular-nums">{loadPct} %</span>}
      </div>
      {loadPct !== null && (
        <div className="h-1 w-48 overflow-hidden rounded-full bg-(--rd-border)">
          <div className="h-full bg-(--rd-accent) transition-[width]" style={{ width: `${loadPct}%` }} />
        </div>
      )}
    </div>
  );
  const endScreen = (overlay: boolean) => (
    <EndScreen
      title={title}
      slug={slug}
      books={endBooks}
      onRestart={restart}
      onBack={onClose}
      overlay={overlay}
      open={overlay ? endOpen : true}
      onDismiss={() => setEndOpen(false)}
    />
  );
  // Page blanche à la bonne taille pendant le rendu : rien ne saute à l'écran
  const pagePlaceholder = <div className="rd-page bg-white" style={{ width: pageWidth, height: slotH }} />;
  // Sans « display » : les boutons masqués sur mobile ajoutent « hidden sm:inline-flex »
  const iconBase =
    "h-9 w-9 shrink-0 items-center justify-center rounded-lg text-(--rd-text) transition-colors hover:bg-(--rd-hover) disabled:opacity-30 disabled:hover:bg-transparent";
  const iconBtn = `inline-flex ${iconBase}`;
  const activeBtn = "bg-(--rd-accent-soft) text-(--rd-accent)";

  const pageProps = {
    width: pageWidth,
    devicePixelRatio: dpr,
    renderTextLayer: false,
    renderAnnotationLayer: false,
    loading: pagePlaceholder,
    className: "rd-page overflow-hidden rounded-sm bg-white shadow-lg shadow-black/15",
  } as const;

  const zoomControls = (compact: boolean): ReactNode => (
    <>
      <button type="button" onClick={() => zoomStep(-1)} title={t.reader.zoomOut} aria-label={t.reader.zoomOut} className={iconBtn}>
        <ZoomOut className="h-4 w-4" />
      </button>
      {compact ? (
        <span className="w-12 text-center text-xs tabular-nums text-(--rd-muted)">
          {textOn ? `${settings.textSize} px` : `${zoomPct} %`}
        </span>
      ) : (
        <select
          value={typeof zoom === "number" ? String(zoom) : zoom}
          onChange={(e) => {
            const v = e.target.value;
            update({ zoom: v === "page" || v === "width" ? v : (Number(v) as ReaderZoom) });
          }}
          aria-label={t.reader.zoomLevel}
          className="h-8 max-w-[150px] rounded-lg border border-(--rd-border) bg-(--rd-surface) px-1.5 text-xs text-(--rd-text) outline-none focus:border-(--rd-accent)"
        >
          <option value="page">{t.reader.fitPage}</option>
          <option value="width">{t.reader.fitWidth}</option>
          {ZOOM_STEPS.map((s) => (
            <option key={s} value={s}>
              {s} %
            </option>
          ))}
        </select>
      )}
      <button type="button" onClick={() => zoomStep(1)} title={t.reader.zoomIn} aria-label={t.reader.zoomIn} className={iconBtn}>
        <ZoomIn className="h-4 w-4" />
      </button>
    </>
  );

  return (
    <div
      ref={rootRef}
      data-theme={settings.theme}
      onPointerDown={settings.sound ? unlockPageSound : undefined}
      className="reader fixed inset-0 z-[100] flex flex-col bg-(--rd-bg) text-(--rd-text)"
    >
      {/* Progression (fine, en haut) */}
      <div className="h-1 w-full bg-(--rd-border)">
        <div className="h-full bg-(--rd-accent) motion-safe:transition-all motion-safe:duration-300 motion-safe:ease-out" style={{ width: `${progress}%` }} />
      </div>

      {/* Barre d'outils */}
      <header
        className={`${barsHidden ? "hidden" : "flex"} items-center gap-1 border-b border-(--rd-border) bg-(--rd-surface) px-2 py-2 sm:gap-1.5 sm:px-3`}
      >
        <button type="button" onClick={onClose} title={t.reader.back} aria-label={t.reader.back} className={iconBtn}>
          <ArrowLeft className="h-5 w-5 rtl:rotate-180" />
        </button>
        <button
          type="button"
          onClick={() => setSidebar((v) => !v)}
          title={t.reader.sidePanel}
          aria-label={t.reader.sidePanel}
          aria-pressed={sidebar}
          className={`${iconBtn} ${sidebar ? activeBtn : ""}`}
        >
          <PanelLeft className="h-5 w-5 rtl:-scale-x-100" />
        </button>
        <div className="ms-1 flex min-w-0 flex-1 items-center gap-2">
          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm font-semibold" style={{ fontFamily: "var(--ma-serif)" }}>
              {title}
            </p>
            {author && <p className="hidden truncate text-xs text-(--rd-muted) sm:block">{author}</p>}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {/* Page / total */}
          <div className="me-1 flex items-center gap-1 text-sm">
            <input
              type="text"
              inputMode="numeric"
              value={pageInput}
              onChange={(e) => setPageInput(e.target.value.replace(/[^\d]/g, ""))}
              onBlur={() => {
                // Sans changement, on ne déplace pas la lecture
                const n = Number(pageInput);
                if (n && n !== pageNumber) goTo(n);
                else setPageInput(String(pageNumber));
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  goTo(Number(pageInput) || pageNumber);
                  (e.target as HTMLInputElement).blur();
                }
              }}
              className="h-8 w-11 rounded-lg border border-(--rd-border) bg-(--rd-surface) text-center tabular-nums outline-none focus:border-(--rd-accent) sm:w-12"
              aria-label={t.reader.pageNumber}
            />
            <span className="whitespace-nowrap text-(--rd-muted) tabular-nums">/ {numPages || "…"}</span>
          </div>

          {/* Zoom (dans le panneau de réglages sur mobile) */}
          <div className="hidden items-center gap-1 md:flex">{zoomControls(textOn)}</div>

          {canSearch && (
            <button
              type="button"
              onClick={() => (sidebar && tab === "search" ? setSidebar(false) : openSearch())}
              title={`${t.reader.searchTab} (Ctrl+F)`}
              aria-label={t.reader.searchTab}
              aria-pressed={sidebar && tab === "search"}
              className={`${iconBase} hidden md:inline-flex ${sidebar && tab === "search" ? activeBtn : ""}`}
            >
              <Search className="h-4 w-4" />
            </button>
          )}
          {textInfo?.hasText && (
            <button
              type="button"
              onClick={() => update({ textMode: !textOn })}
              title={t.reader.textModeDesc}
              aria-label={t.reader.textMode}
              aria-pressed={textOn}
              className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border px-2 text-sm font-medium transition-colors sm:px-2.5 ${
                textOn ? "border-(--rd-accent) bg-(--rd-accent-soft) text-(--rd-accent)" : "border-(--rd-border) hover:bg-(--rd-hover)"
              }`}
            >
              <Type className="h-4 w-4" />
              <span className="hidden lg:inline">{t.reader.textMode}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => (textOn ? (update({ textMode: false }), setFlip(true)) : setFlip(!flip))}
            title={t.reader.flipDesc}
            aria-label={t.reader.flip}
            aria-pressed={flip}
            className={`${textInfo?.hasText ? "hidden md:inline-flex" : "inline-flex"} h-9 shrink-0 items-center gap-1.5 rounded-lg border px-2 text-sm font-medium transition-colors sm:px-2.5 ${
              flip ? "border-(--rd-accent) bg-(--rd-accent-soft) text-(--rd-accent)" : "border-(--rd-border) hover:bg-(--rd-hover)"
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span className="hidden lg:inline">{t.reader.flip}</span>
          </button>
          {flip && (
            <button
              type="button"
              onClick={() => {
                const on = !settings.sound;
                update({ sound: on });
                if (on) {
                  unlockPageSound();
                  playPageSound();
                }
              }}
              title={t.reader.soundToggle}
              aria-label={t.reader.soundToggle}
              aria-pressed={settings.sound}
              className={`${iconBtn} ${settings.sound ? activeBtn : ""}`}
            >
              {settings.sound ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
            </button>
          )}
          <button
            type="button"
            onClick={() => toggleBookmark(shown.find((p) => bookmarks.includes(p)) ?? shown[0])}
            title={marked ? t.reader.removeBookmark : t.reader.addBookmark}
            aria-label={marked ? t.reader.removeBookmark : t.reader.addBookmark}
            aria-pressed={marked}
            disabled={!numPages}
            className={`${iconBtn} ${marked ? "text-[#e08a00]" : ""}`}
          >
            <Bookmark className={`h-5 w-5 ${marked ? "fill-[#fca311]" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => setPanel(true)}
            title={t.reader.settings}
            aria-label={t.reader.settings}
            aria-haspopup="dialog"
            aria-expanded={panel}
            className={`${iconBtn} ${panel ? activeBtn : ""}`}
          >
            <span className="text-[15px] font-semibold" style={{ fontFamily: "var(--ma-serif)" }} aria-hidden="true">
              Aa
            </span>
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            title={t.reader.fullscreen}
            aria-label={t.reader.fullscreen}
            aria-pressed={fullscreen}
            className={`${iconBase} hidden sm:inline-flex`}
          >
            {fullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
          <a
            href={downloadHref}
            data-download={slug}
            title={t.reader.download}
            aria-label={t.reader.download}
            className="ms-1 hidden h-9 shrink-0 items-center gap-1.5 rounded-lg bg-[#2d3fa6] px-3 text-sm font-semibold text-white hover:bg-[#25348a] sm:inline-flex"
          >
            <Download className="h-4 w-4" />
            <span>PDF</span>
          </a>
        </div>
      </header>

      <Document
        key={attempt}
        file={pdfUrl}
        options={PDF_OPTIONS}
        onLoadProgress={({ loaded, total }) => {
          if (total > 0) setLoadPct(Math.min(99, Math.round((loaded / total) * 100)));
        }}
        onLoadSuccess={async (pdf) => {
          pdfDocRef.current = pdf;
          setError(null);
          setLoadPct(null);
          const generated = await isGeneratedPdf(pdf);
          // PDF générés : les pages vides de la fin ne comptent pas
          const total = generated ? await lastTextPage(pdf) : pdf.numPages;
          // Scans Google Livres : le livre commence après les pages d'avertissement
          const first = generated ? 1 : await firstContentPage(pdf).catch(() => 1);
          if (pdfDocRef.current !== pdf) return;
          if (generated) setTextInfo({ hasText: true, clean: true });
          else
            hasUsableText(pdf, first)
              .catch(() => false)
              .then((hasText) => setTextInfo({ hasText, clean: false }));
          setNumPages(total);
          const wanted = freshStart && pageNumberRef.current === 1 ? first : pageNumberRef.current;
          const start = Math.min(wanted, total);
          if (start !== pageNumberRef.current) {
            setPageNumber(start);
            setPageInput(String(start));
          }
          // Livre ouvert : mémorise la position de départ avec le nombre total de pages
          onPageChangeRef.current?.(start, total);
          pdf.getOutline?.().then((o) => setHasOutline(!!o && o.length > 0)).catch(() => {});
          pdf
            .getPage(1)
            .then((p) => {
              const vp = p.getViewport({ scale: 1 });
              if (vp.width > 0) {
                setAspect(vp.height / vp.width);
                setNatW(vp.width);
              }
            })
            .catch(() => {});
        }}
        onLoadError={(e) => {
          setError(e.message);
          setLoadPct(null);
          // Coupure réseau ou source lente : un nouvel essai automatique, une seule fois
          if (e.name !== "InvalidPDFException" && !autoRetried.current) {
            autoRetried.current = true;
            setTimeout(() => setAttempt((a) => a + 1), 1500);
            return;
          }
          // Fichier reçu mais illisible (une coupure réseau donne une autre erreur)
          if (e.name === "InvalidPDFException" && slug) {
            fetch("/api/mesure/fichier", { method: "POST", body: JSON.stringify({ slug }), keepalive: true }).catch(
              () => {}
            );
          }
        }}
        loading={<div className="flex w-full flex-1 items-center justify-center">{fileLoader}</div>}
        error={
          <div className="flex w-full flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
            <p className="text-base font-medium">{t.reader.cannotDisplay}</p>
            <p className="max-w-sm text-sm text-(--rd-muted)">{t.reader.errorHelp}</p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  setAttempt((a) => a + 1);
                }}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-(--rd-border) bg-(--rd-surface) px-4 text-sm font-medium hover:bg-(--rd-hover)"
              >
                <RotateCcw className="h-4 w-4" /> {t.reader.retry}
              </button>
              <a
                href={downloadHref}
                data-download={slug}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#2d3fa6] px-4 text-sm font-semibold text-white hover:bg-[#25348a]"
              >
                <Download className="h-4 w-4" /> {t.reader.download}
              </a>
            </div>
            {reportHref && (
              <a href={reportHref} className="text-xs text-(--rd-muted) underline underline-offset-2 hover:text-(--rd-text)">
                {t.reader.reportPages}
              </a>
            )}
          </div>
        }
        className="relative flex min-h-0 flex-1"
      >
        {sidebar && (
          <Sidebar
            overlay={narrow}
            onClose={() => setSidebar(false)}
            tab={tab}
            setTab={setTab}
            numPages={numPages}
            aspect={aspect}
            shown={shown}
            goTo={goTo}
            hasOutline={hasOutline}
            bookmarks={bookmarks}
            onRemoveBookmark={toggleBookmark}
            loader={pageLoader}
            search={
              canSearch && pdfDocRef.current
                ? { pdf: pdfDocRef.current, query: searchQuery, setQuery: setSearchQuery }
                : undefined
            }
          />
        )}

        {/* Zone de lecture */}
        <div
          ref={setAreaNode}
          tabIndex={0}
          aria-label={title}
          onScroll={textOn || flip || paged ? undefined : onScroll}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="relative min-h-0 flex-1 overflow-auto p-3 outline-none sm:p-6"
        >
          {error ? (
            <div className="py-24 text-center text-(--rd-muted)">
              <p className="mb-2">{t.reader.cannotDisplay}</p>
              <p className="text-sm">{error}</p>
            </div>
          ) : textPending ? (
            <div className="flex justify-center">{pageLoader}</div>
          ) : textOn && pdfDocRef.current && numPages > 0 ? (
            <TextView
              key={textJump}
              pdf={pdfDocRef.current}
              numPages={numPages}
              startPage={pageNumber}
              scroller={areaRef}
              fontSize={settings.textSize}
              clean={!!textInfo?.clean}
              rtl={rtl}
              language={language}
              aspect={aspect}
              onPage={syncPage}
              footer={endScreen(false)}
              labels={{
                previous: t.reader.prevPages,
                loading: t.reader.loading,
                scanNote: t.reader.scanNote,
                page: (n) => fmt(t.common.page, { n }),
              }}
            />
          ) : flip && area.w > 0 && numPages > 0 ? (
            <div className="flex min-h-full min-w-full">
              <div className="m-auto">
                <FlipBook
                  key={`${flipLayout.w}x${flipLayout.h}-${flipLayout.portrait ? "p" : "l"}-${flipBase}`}
                  ref={flipRef}
                  width={flipLayout.w}
                  height={flipLayout.h}
                  size="fixed"
                  minWidth={120}
                  maxWidth={4000}
                  minHeight={160}
                  maxHeight={6000}
                  showCover={flipBase === 0}
                  mobileScrollSupport={false}
                  flippingTime={reducedMotion ? 180 : 650}
                  drawShadow
                  maxShadowOpacity={0.35}
                  usePortrait={flipLayout.portrait}
                  startPage={Math.max(0, flipCurRef.current - flipBase)}
                  className="flip-book drop-shadow-[0_18px_30px_rgba(20,20,30,0.25)]"
                  style={FLIP_STYLE}
                  onFlip={onFlip}
                  onChangeState={onFlipState}
                  onInit={onFlipInit}
                >
                  {flipPages}
                </FlipBook>
              </div>
            </div>
          ) : paged && area.w > 0 && rows.length > 0 ? (
            // Une page / deux pages : les pages affichées, plus celles d'avant et d'après
            // dessinées en coulisse (cachées) : en tournant la page, elles sont déjà prêtes
            // au lieu d'une page blanche le temps du dessin.
            <div className="relative flex min-h-full min-w-full">
              <div className={`m-auto flex items-start ${rtl ? "flex-row-reverse" : ""}`} style={{ gap }}>
                {nearRows.map(({ n, shown: visible }) => (
                  <div
                    key={`w-${n}-${pageWidth}`}
                    aria-hidden={visible ? undefined : true}
                    style={visible ? undefined : HIDDEN_PAGE}
                  >
                    <Page pageNumber={n} {...pageProps} />
                  </div>
                ))}
              </div>
            </div>
          ) : area.w > 0 && rows.length > 0 ? (
            <div className="flex flex-col items-center" style={{ gap }}>
              {rows.map((pages, r) => (
                <div key={r} className="flex shrink-0 items-start" style={{ height: slotH, gap }}>
                  {r >= range[0] && r <= range[1]
                    ? pages.map((n) => <Page key={`p-${n}-${pageWidth}`} pageNumber={n} {...pageProps} />)
                    : pages.map((n) => (
                        <div key={n} className="rounded-sm bg-(--rd-placeholder)" style={{ width: pageWidth, height: slotH }} />
                      ))}
                </div>
              ))}
              {range[1] >= rows.length - 1 && <div className="w-full max-w-[720px]">{endScreen(false)}</div>}
            </div>
          ) : (
            <div className="flex justify-center">{pageLoader}</div>
          )}
        </div>

        {/* Téléphone en mode page : le mode texte est proposé tant qu'aucun choix n'est fait */}
        {phone && textInfo?.hasText && !textOn && settings.textMode === null && !(flip && hint) && (
          <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex justify-center px-4">
            <p className="pointer-events-auto flex items-center gap-2 rounded-full bg-[#14213d] py-1.5 ps-4 pe-1.5 text-sm text-white shadow-xl">
              <span>{t.reader.textHint}</span>
              <button
                type="button"
                onClick={() => update({ textMode: true })}
                className="rounded-full bg-[#fca311] px-3 py-1.5 font-semibold text-[#14213d]"
              >
                {t.reader.textMode}
              </button>
              <button
                type="button"
                onClick={() => update({ textMode: false })}
                aria-label={t.reader.closePanel}
                className="rounded-full p-1.5 hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </p>
          </div>
        )}

        {/* Astuce à la première ouverture du mode Feuilleter */}
        {flip && hint && (
          <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex justify-center px-4">
            <p className="pointer-events-auto flex items-center gap-3 rounded-full bg-[#14213d] px-4 py-2.5 text-sm text-white shadow-xl">
              <span>{flipLayout.portrait ? t.reader.flipHintTouch : t.reader.flipHint}</span>
              <button
                type="button"
                onClick={dismissHint}
                className="rounded-full px-2 py-0.5 font-semibold text-[#fca311] hover:bg-white/10"
              >
                {t.reader.gotIt}
              </button>
            </p>
          </div>
        )}
      </Document>

      {/* Barre basse flottante (une page, deux pages, Feuilleter) */}
      {(paged || flip) && !barsHidden && (
        <footer className="flex justify-center px-3 pb-3 pt-1">
          <div dir="ltr" className="flex w-full max-w-[760px] items-center gap-2 rounded-full border border-(--rd-border) bg-(--rd-surface) px-2 py-1.5 shadow-lg shadow-black/10 sm:gap-3">
            <button
              type="button"
              onClick={goLeft}
              disabled={rtl ? !numPages : atStart}
              className={`${iconBtn} rounded-full`}
              title={rtl ? t.reader.nextKey : t.reader.prevKey}
              aria-label={rtl ? t.reader.nextKey : t.reader.prevKey}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="shrink-0 whitespace-nowrap text-sm tabular-nums" aria-live="polite">
              {fmt(t.reader.pageOf, { n: pageLabel, total: numPages || "…" })}
            </span>
            <input
              type="range"
              min={1}
              max={Math.max(1, numPages)}
              value={pageNumber}
              onChange={(e) => goTo(Number(e.target.value))}
              dir={rtl ? "rtl" : "ltr"}
              className="h-1.5 min-w-0 flex-1 cursor-pointer appearance-none rounded-full bg-(--rd-border) accent-[#fca311]"
              aria-label={t.reader.progress}
            />
            <span className="w-10 shrink-0 text-end text-sm font-semibold tabular-nums text-(--rd-pct)">
              {Math.round(progress)}%
            </span>
            {flip && <div className="hidden items-center gap-0.5 sm:flex">{zoomControls(true)}</div>}
            <button
              type="button"
              onClick={goRight}
              disabled={rtl ? atStart : !numPages}
              className={`${iconBtn} rounded-full`}
              title={rtl ? t.reader.prevKey : t.reader.nextKey}
              aria-label={rtl ? t.reader.prevKey : t.reader.nextKey}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </footer>
      )}

      {(paged || flip) && endScreen(true)}

      <SettingsPanel
        open={panel}
        onClose={() => setPanel(false)}
        settings={layout === settings.layout ? settings : { ...settings, layout }}
        update={update}
        sheet={mobile}
        available={{ layout: true, flip: true, sound: true, wakeLock: canWakeLock }}
        onLayout={setLayout}
        onFlip={setFlip}
        signedIn={!!signedIn}
        reportHref={reportHref}
        text={textInfo?.hasText ? { on: textOn, toggle: (on) => update({ textMode: on }) } : undefined}
        mobileTools={
          narrow
            ? { zoomLabel, zoomIn: () => zoomStep(1), zoomOut: () => zoomStep(-1), downloadHref, downloadSlug: slug }
            : undefined
        }
      />

      {/* Enregistrement impossible (stockage plein ou bloqué) : la lecture continue */}
      {saveFailed && (
        <div role="status" className="pointer-events-none fixed inset-x-0 top-16 z-[130] flex justify-center px-4">
          <p className="pointer-events-auto flex max-w-md items-start gap-3 rounded-xl border border-(--rd-border) bg-(--rd-surface) px-4 py-3 text-sm shadow-lg">
            <span className="flex-1">{t.reader.saveFailed}</span>
            <button
              type="button"
              onClick={dismissSaveError}
              aria-label={t.reader.closePanel}
              className="shrink-0 rounded p-0.5 text-(--rd-muted) hover:text-(--rd-text)"
            >
              <X className="h-4 w-4" />
            </button>
          </p>
        </div>
      )}
    </div>
  );
}
