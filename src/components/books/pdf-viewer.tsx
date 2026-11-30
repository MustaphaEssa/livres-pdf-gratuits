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
} from "react";
import { Document, Page, Outline, Thumbnail, pdfjs } from "react-pdf";
import HTMLFlipBook from "react-pageflip";

// Le typage strict de react-pageflip exige toutes les props ; on l'assouplit.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const FlipBook = HTMLFlipBook as any;
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Loader2,
  TextCursor,
  X,
  BookOpen,
  PanelLeft,
  Download,
  Maximize2,
  Minimize2,
  Columns2,
  Square,
  List,
  Images,
} from "lucide-react";

// Worker servi localement depuis /public (copié depuis pdfjs-dist)
pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

const PDF_OPTIONS = {
  standardFontDataUrl: "/standard_fonts/",
  disableStream: false,
  disableAutoFetch: false,
};

const MAX_WIDTH = 920; // largeur max d'UNE page (lecture confortable)
const FLIP_STYLE = {}; // objet stable : react-pageflip est mémoïsé sur ses props
const FLIP_KEEP = 12; // pages gardées en image de part et d'autre de la page courante
// Le Flip Book ne reçoit qu'une fenêtre de pages autour de la page courante (qui
// avance avec la lecture) : le livre reste léger quelle que soit sa longueur.
const FLIP_WINDOW = 10;
const HINT_KEY = "reader:flipHint";
const RENDER_AHEAD = 2; // rangées dessinées au-delà de l'écran (défilement continu)

interface PdfViewerProps {
  pdfUrl: string;
  title: string;
  onClose: () => void;
  initialPage?: number;
  onPageChange?: (page: number, total: number) => void;
}

/**
 * Premier index (0-based) de la fenêtre du Flip Book pour la page courante `c`.
 * 0 = début du livre (couverture seule). Sinon index impair : la fenêtre commence
 * par une page de gauche (paire), comme 2–3, 4–5… dans un livre ouvert.
 */
function flipBaseFor(c: number) {
  if (c < FLIP_WINDOW - 3) return 0;
  let b = c - 3;
  if (b % 2 === 0) b -= 1;
  return Math.max(1, b);
}

// Cache des pages rendues en image pour le Flip Book. Chaque page s'y abonne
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

// Page du Flip Book. page-flip réécrit le style de l'élément racine : la taille et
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
        <div className="relative overflow-hidden bg-white" style={{ width: w, height: h }}>
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} alt={alt} draggable={false} style={{ width: w, height: h, display: "block" }} />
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

// Miniature chargée seulement quand elle entre dans la vue (perf sur gros PDF).
function LazyThumb({
  pageNumber,
  active,
  onClick,
}: {
  pageNumber: number;
  active: boolean;
  onClick: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { root: el.closest("[data-thumb-scroll]"), rootMargin: "300px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      className={`group flex w-full flex-col items-center gap-1 rounded-lg p-2 transition-colors ${
        active ? "bg-[#e8ebf8]" : "hover:bg-[#f1e9da]"
      }`}
    >
      <div
        className={`overflow-hidden rounded border bg-white ${
          active ? "border-[#2d3fa6] ring-1 ring-[#2d3fa6]" : "border-[#e6dfd2]"
        }`}
        style={{ width: 112, minHeight: 150 }}
      >
        {seen ? (
          <Thumbnail pageNumber={pageNumber} width={112} />
        ) : (
          <div className="flex h-[150px] w-[112px] items-center justify-center text-[#c9bfae]">
            <Loader2 className="h-4 w-4 animate-spin" />
          </div>
        )}
      </div>
      <span className={`text-xs ${active ? "font-semibold text-[#2d3fa6]" : "text-[#5d584f]"}`}>
        {pageNumber}
      </span>
    </button>
  );
}

// Lecteur PDF immersif : défilement continu (une ou deux pages par rangée, seules les
// pages à l'écran sont dessinées), Flip Book, miniatures + sommaire, zoom, plein écran.
export function PdfViewer({ pdfUrl, title, onClose, initialPage = 1, onPageChange }: PdfViewerProps) {
  const { t } = useI18n();
  const rootRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(Math.max(1, initialPage));
  const [pageInput, setPageInput] = useState(String(Math.max(1, initialPage)));
  const [zoom, setZoom] = useState(1);
  // Page entière visible par défaut ; largeur d'écran sur mobile (réglé au montage)
  const [fitMode, setFitMode] = useState<"width" | "page">("page");
  const [area, setArea] = useState({ w: 0, h: 0 });
  const [dpr, setDpr] = useState(1);
  const [showText, setShowText] = useState(false);
  const [spread, setSpread] = useState(false); // double-page
  const [sidebar, setSidebar] = useState(false);
  const [tab, setTab] = useState<"pages" | "outline">("pages");
  const [hasOutline, setHasOutline] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [aspect, setAspect] = useState(1.414); // hauteur/largeur d'une page (A4 par défaut)
  const pdfDocRef = useRef<import("pdfjs-dist").PDFDocumentProxy | null>(null);

  // Valeurs courantes lues par des callbacks stables (react-pageflip, file de rendu, défilement)
  const numPagesRef = useRef(0);
  numPagesRef.current = numPages;
  const pageNumberRef = useRef(pageNumber);
  pageNumberRef.current = pageNumber;
  const onPageChangeRef = useRef(onPageChange);
  onPageChangeRef.current = onPageChange;

  // Réglages au montage (indépendants du chargement du PDF)
  useEffect(() => {
    setDpr(Math.min(2, window.devicePixelRatio || 1));
    setSpread(window.innerWidth >= 1100);
    if (window.innerWidth < 768) setFitMode("width");
    const onResize = () => {
      if (window.innerWidth < 1100) setSpread(false);
    };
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
    const update = () => setArea({ w: el.clientWidth, h: el.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    roRef.current = ro;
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

  const cols = spread ? 2 : 1;
  const small = area.w > 0 && area.w < 640;
  const pad = small ? 24 : 48; // marge intérieure de la zone (p-3 / p-6), deux côtés
  const gap = small ? 12 : 24; // espace entre deux pages / deux rangées
  // Largeur de rendu d'UNE page selon le mode d'ajustement + zoom
  const pageWidth = useMemo(() => {
    const gutter = cols === 2 ? gap : 0;
    const avail = (area.w || MAX_WIDTH) - pad - gutter;
    const base =
      fitMode === "width"
        ? Math.min(avail / cols, MAX_WIDTH)
        : Math.min(((area.h || 800) - pad) / aspect, avail / cols, MAX_WIDTH);
    return Math.max(180, Math.floor(base * zoom));
  }, [area, cols, fitMode, zoom, aspect, pad, gap]);
  const slotH = Math.round(pageWidth * aspect);
  const rowH = slotH + gap;

  // ---------- Défilement continu ----------
  // Rangées : une page par rangée, ou en double page la page 1 seule puis 2–3, 4–5…
  const rows = useMemo(() => {
    if (!numPages) return [] as number[][];
    if (!spread) return Array.from({ length: numPages }, (_, i) => [i + 1]);
    const r: number[][] = [[1]];
    for (let p = 2; p <= numPages; p += 2) r.push(p + 1 <= numPages ? [p, p + 1] : [p]);
    return r;
  }, [numPages, spread]);
  const rowOf = useCallback((p: number) => (spread ? (p <= 1 ? 0 : Math.floor(p / 2)) : p - 1), [spread]);
  const [range, setRange] = useState<[number, number]>([0, 2]);

  const syncPage = useCallback((p: number) => {
    setPageNumber(p);
    setPageInput(String(p));
    onPageChangeRef.current?.(p, numPagesRef.current);
  }, []);

  // Rangées à dessiner + page courante d'après la position de défilement
  const measure = useCallback(() => {
    const el = areaRef.current;
    if (!el || !rows.length) return;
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

  // ---------- Flip Book ----------
  const [flip, setFlip] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const flipRef = useRef<any>(null);
  const flipCurRef = useRef(0); // index global (0-based) de la page affichée
  const [flipBase, setFlipBase] = useState(0); // premier index global de la fenêtre
  const flipBaseRef = useRef(0);
  flipBaseRef.current = flipBase;
  const flippingRef = useRef(false); // animation en cours : on ne rend rien
  const [store] = useState(createImageStore);
  const [hint, setHint] = useState(false);

  // Dimensions d'une page : livre ouvert (2 pages) si la place le permet, sinon une
  // seule page qui occupe l'écran (mobile).
  const flipLayout = useMemo(() => {
    const aw = area.w || 900;
    const ah = area.h || 800;
    const landW = Math.floor(Math.min((aw - pad) / 2, (ah - pad) / aspect));
    const portrait = aw < 768 || landW < 260;
    const raw = portrait ? Math.floor(Math.min(aw - pad, (ah - pad) / aspect)) : landW;
    const w = Math.max(120, raw);
    return { w, h: Math.floor(w * aspect), portrait };
  }, [area, aspect, pad]);
  const flipW = flipLayout.w;
  const flipLen = Math.max(0, Math.min(FLIP_WINDOW, numPages - flipBase));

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
        const cur = flipCurRef.current + 1;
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
  }, [store, flipW, dpr]);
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
      syncPage(flipCurRef.current + 1);
      setHint(false);
    },
    [syncPage]
  );
  const onFlipState = useCallback(
    (e: { data: string }) => {
      flippingRef.current = e.data !== "read";
      if (flippingRef.current) return;
      pump();
      // Près du bord de la fenêtre : on la recentre (le livre se reconstruit sur
      // les mêmes pages, à la même place)
      const base = flipBaseRef.current;
      const len = Math.min(FLIP_WINDOW, numPagesRef.current - base);
      const local = flipCurRef.current - base;
      if ((local < 2 && base > 0) || (local > len - 4 && base + len < numPagesRef.current)) {
        const next = flipBaseFor(flipCurRef.current);
        if (next !== base) setFlipBase(next);
      }
    },
    [pump]
  );

  // Pages de la fenêtre : ne changent qu'avec la fenêtre ou la taille, jamais à chaque page
  const flipPages = useMemo(
    () =>
      Array.from({ length: flipLen }, (_, i) => {
        const n = flipBase + i + 1;
        const side = flipLayout.portrait || n === 1 ? null : n % 2 === 0 ? "left" : "right";
        return (
          <FlipPage
            key={n}
            n={n}
            w={flipLayout.w}
            h={flipLayout.h}
            store={store}
            side={side}
            alt={fmt(t.common.page, { n })}
          />
        );
      }),
    [flipLen, flipBase, flipLayout.w, flipLayout.h, flipLayout.portrait, store, t.common.page]
  );

  const toggleFlip = useCallback(() => {
    setFlip((on) => {
      if (!on) {
        flipCurRef.current = Math.max(0, pageNumberRef.current - 1);
        setFlipBase(flipBaseFor(flipCurRef.current));
        try {
          setHint(!localStorage.getItem(HINT_KEY));
        } catch {
          /* ignore */
        }
      }
      return !on;
    });
  }, []);

  const dismissHint = useCallback(() => {
    setHint(false);
    try {
      localStorage.setItem(HINT_KEY, "1");
    } catch {
      /* ignore */
    }
  }, []);

  // ---------- Navigation ----------
  const rowTop = useCallback((r: number) => pad / 2 + r * rowH, [pad, rowH]);

  const goTo = useCallback(
    (n: number) => {
      const total = numPages || n;
      const target = Math.max(1, Math.min(total, n));
      if (flip) {
        const c = target - 1;
        flipCurRef.current = c;
        const base = flipBaseFor(c);
        if (base !== flipBaseRef.current) setFlipBase(base);
        else {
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
      const r = rowOf(target);
      syncPage(rows[r]?.[0] ?? target);
      areaRef.current?.scrollTo({ top: rowTop(r) - 8 });
    },
    [numPages, flip, rows, rowOf, rowTop, syncPage, pump]
  );

  const curRow = rows.length ? rows[Math.min(rows.length - 1, rowOf(pageNumber))] : [pageNumber];
  const goPrev = useCallback(() => {
    if (flip) {
      try {
        flipRef.current?.pageFlip().flipPrev();
      } catch {
        /* ignore */
      }
      return;
    }
    const r = rowOf(pageNumber);
    goTo(r > 0 ? rows[r - 1][0] : 1);
  }, [flip, rowOf, pageNumber, rows, goTo]);
  const goNext = useCallback(() => {
    if (flip) {
      try {
        flipRef.current?.pageFlip().flipNext();
      } catch {
        /* ignore */
      }
      return;
    }
    const r = rowOf(pageNumber);
    if (r + 1 < rows.length) goTo(rows[r + 1][0]);
  }, [flip, rowOf, pageNumber, rows, goTo]);

  // Place la page courante en haut de l'écran à l'ouverture et quand la taille des
  // pages change (zoom, ajustement, double page) ; puis recalcule les rangées visibles.
  useEffect(() => {
    const el = areaRef.current;
    if (flip || !el || !rows.length || area.w === 0) return;
    el.scrollTop = rowTop(rowOf(pageNumberRef.current)) - 8;
    measure();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flip, rows, rowH, area.w > 0]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el?.tagName === "INPUT") return;
      if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
      else if (e.key === " " && flip) {
        e.preventDefault();
        goNext();
      } else if (e.key === "Escape") {
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        else onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goPrev, goNext, onClose, flip]);

  // Précharge les pages suivantes (requêtes partielles du PDF)
  useEffect(() => {
    const pdf = pdfDocRef.current;
    if (!pdf || !numPages) return;
    for (let p = pageNumber + 1; p <= Math.min(numPages, pageNumber + 3); p++) pdf.getPage(p).catch(() => {});
  }, [pageNumber, numPages]);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else rootRef.current?.requestFullscreen?.().catch(() => {});
  }, []);

  const progress = numPages > 0 ? (pageNumber / numPages) * 100 : 0;
  const flipPair = flip && !flipLayout.portrait && pageNumber > 1 && pageNumber % 2 === 0 && pageNumber + 1 <= numPages;
  const shown = flip ? (flipPair ? [pageNumber, pageNumber + 1] : [pageNumber]) : curRow;
  const pageLabel = shown.length > 1 ? `${shown[0]}–${shown[shown.length - 1]}` : String(shown[0]);
  const atEnd = numPages > 0 && shown[shown.length - 1] >= numPages;

  const pageLoader = (
    <div className="flex items-center gap-2 py-24 text-[#5d584f]">
      <Loader2 className="h-5 w-5 animate-spin" /> {t.reader.loading}
    </div>
  );
  // Page blanche à la bonne taille pendant le rendu : rien ne saute à l'écran
  const pagePlaceholder = <div className="bg-white" style={{ width: pageWidth, height: slotH }} />;
  // Sans « display » : les boutons masqués sur mobile ajoutent « hidden md:inline-flex »
  const iconBase =
    "h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#1c1b19] transition-colors hover:bg-[#f1e9da] disabled:opacity-30 disabled:hover:bg-transparent";
  const iconBtn = `inline-flex ${iconBase}`;
  const activeBtn = "bg-[#e8ebf8] text-[#2d3fa6]";

  const pageProps = {
    width: pageWidth,
    devicePixelRatio: dpr,
    renderTextLayer: showText,
    renderAnnotationLayer: showText,
    loading: pagePlaceholder,
    className: "overflow-hidden rounded-sm bg-white shadow-lg shadow-black/15",
  } as const;

  return (
    <div ref={rootRef} className="fixed inset-0 z-[100] flex flex-col bg-[#f3eee5]">
      {/* Progression (fine, en haut) */}
      <div className="h-1 w-full bg-[#e6dfd2]">
        <div
          className="h-full bg-[#2d3fa6] transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Barre supérieure */}
      <header className="flex items-center gap-1 border-b border-[#e6dfd2] bg-white px-2 py-2 sm:gap-2 sm:px-3">
        <button
          type="button"
          onClick={() => setSidebar((v) => !v)}
          title={t.reader.thumbnails}
          aria-label={t.reader.thumbnails}
          className={`${iconBtn} ${sidebar ? activeBtn : ""}`}
        >
          <PanelLeft className="h-5 w-5" />
        </button>
        <div className="mr-1 flex min-w-0 flex-1 items-center gap-2 text-[#1c1b19]">
          <BookOpen className="hidden h-5 w-5 shrink-0 text-[#2d3fa6] sm:block" />
          <span className="truncate text-sm font-semibold" style={{ fontFamily: "var(--ma-serif)" }}>
            {title}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {/* Saut de page */}
          <div className="mr-1 hidden items-center gap-1 text-sm text-[#1c1b19] sm:flex">
            <input
              type="text"
              inputMode="numeric"
              value={pageInput}
              onChange={(e) => setPageInput(e.target.value.replace(/[^\d]/g, ""))}
              onBlur={() => goTo(Number(pageInput) || pageNumber)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  goTo(Number(pageInput) || pageNumber);
                  (e.target as HTMLInputElement).blur();
                }
              }}
              className="h-8 w-12 rounded-lg border border-[#e6dfd2] bg-white text-center outline-none focus:border-[#2d3fa6]"
              aria-label={t.reader.pageNumber}
            />
            <span className="text-[#5d584f]">/ {numPages || "…"}</span>
          </div>

          {/* Ajustement + zoom (sans objet en Flip Book ; pincer pour zoomer sur mobile) */}
          <div className="hidden items-center gap-1 sm:flex">
            <button
              type="button"
              onClick={() => setFitMode((m) => (m === "width" ? "page" : "width"))}
              title={fitMode === "width" ? t.reader.fitPage : t.reader.fitWidth}
              aria-label={fitMode === "width" ? t.reader.fitPage : t.reader.fitWidth}
              className={iconBtn}
              disabled={flip}
            >
              <span className="text-[11px] font-semibold">{fitMode === "width" ? "⤢" : "↔"}</span>
            </button>
            <button
              type="button"
              onClick={() => setZoom((s) => Math.max(0.5, +(s - 0.15).toFixed(2)))}
              title={t.reader.zoomOut}
              aria-label={t.reader.zoomOut}
              className={iconBtn}
              disabled={flip}
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="w-10 text-center text-xs text-[#5d584f]">{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              onClick={() => setZoom((s) => Math.min(3, +(s + 0.15).toFixed(2)))}
              title={t.reader.zoomIn}
              aria-label={t.reader.zoomIn}
              className={iconBtn}
              disabled={flip}
            >
              <ZoomIn className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={toggleFlip}
            title={t.reader.flipBook}
            aria-label={t.reader.flipBook}
            aria-pressed={flip}
            className={`ml-1 inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border px-2.5 text-sm font-medium transition-colors ${
              flip
                ? "border-[#2d3fa6] bg-[#e8ebf8] text-[#2d3fa6]"
                : "border-[#e6dfd2] text-[#1c1b19] hover:bg-[#f1e9da]"
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span className="hidden lg:inline">Flip&nbsp;Book</span>
          </button>
          <div className="mx-1 hidden h-5 w-px bg-[#e6dfd2] md:block" />
          <button
            type="button"
            onClick={() => setSpread((v) => !v)}
            title={spread ? t.reader.single : t.reader.double}
            aria-label={spread ? t.reader.single : t.reader.double}
            className={`${iconBase} hidden md:inline-flex ${spread ? activeBtn : ""}`}
            disabled={flip}
          >
            {spread ? <Square className="h-4 w-4" /> : <Columns2 className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setShowText((v) => !v)}
            title={t.reader.textSelect}
            aria-label={t.reader.textSelect}
            className={`${iconBase} hidden md:inline-flex ${showText ? activeBtn : ""}`}
            disabled={flip}
          >
            <TextCursor className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            title={t.reader.fullscreen}
            aria-label={t.reader.fullscreen}
            className={`${iconBase} hidden sm:inline-flex`}
          >
            {fullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
          <a
            href={pdfUrl}
            download
            title={t.reader.download}
            aria-label={t.reader.download}
            className="ml-1 inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-[#2d3fa6] px-2.5 text-sm font-semibold text-white hover:bg-[#25348a] sm:px-3"
          >
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">PDF</span>
          </a>
          <button type="button" onClick={onClose} title={t.reader.close} aria-label={t.reader.close} className={iconBtn}>
            <X className="h-5 w-5" />
          </button>
        </div>
      </header>

      <Document
        file={pdfUrl}
        options={PDF_OPTIONS}
        onLoadSuccess={(pdf) => {
          pdfDocRef.current = pdf;
          setNumPages(pdf.numPages);
          setError(null);
          const start = Math.min(pageNumberRef.current, pdf.numPages);
          if (start !== pageNumberRef.current) {
            setPageNumber(start);
            setPageInput(String(start));
          }
          // Livre ouvert : mémorise la position de départ avec le nombre total de pages
          onPageChangeRef.current?.(start, pdf.numPages);
          pdf.getOutline?.().then((o) => setHasOutline(!!o && o.length > 0)).catch(() => {});
          pdf
            .getPage(1)
            .then((p) => {
              const vp = p.getViewport({ scale: 1 });
              if (vp.width > 0) setAspect(vp.height / vp.width);
            })
            .catch(() => {});
        }}
        onLoadError={(e) => setError(e.message)}
        loading={<div className="flex w-full flex-1 items-center justify-center">{pageLoader}</div>}
        error={
          <div className="flex w-full flex-1 items-center justify-center py-24 text-center text-[#5d584f]">
            {t.reader.cannotDisplay}
          </div>
        }
        className="flex min-h-0 flex-1"
      >
        {/* Barre latérale : miniatures / sommaire */}
        {sidebar && (
          <aside className="flex w-[180px] shrink-0 flex-col border-r border-[#e6dfd2] bg-white">
            <div className="flex border-b border-[#e6dfd2] text-sm">
              <button
                type="button"
                onClick={() => setTab("pages")}
                className={`flex flex-1 items-center justify-center gap-1 py-2 ${
                  tab === "pages" ? "border-b-2 border-[#2d3fa6] font-semibold text-[#2d3fa6]" : "text-[#5d584f]"
                }`}
              >
                <Images className="h-4 w-4" /> {t.reader.pagesTab}
              </button>
              <button
                type="button"
                onClick={() => setTab("outline")}
                className={`flex flex-1 items-center justify-center gap-1 py-2 ${
                  tab === "outline" ? "border-b-2 border-[#2d3fa6] font-semibold text-[#2d3fa6]" : "text-[#5d584f]"
                }`}
              >
                <List className="h-4 w-4" /> {t.reader.outlineTab}
              </button>
            </div>
            <div data-thumb-scroll className="min-h-0 flex-1 overflow-y-auto p-2">
              {tab === "pages" ? (
                numPages > 0 ? (
                  <div className="space-y-1">
                    {Array.from({ length: numPages }, (_, i) => i + 1).map((n) => (
                      <LazyThumb key={n} pageNumber={n} active={shown.includes(n)} onClick={() => goTo(n)} />
                    ))}
                  </div>
                ) : (
                  <div className="p-4">{pageLoader}</div>
                )
              ) : hasOutline ? (
                <div className="pdf-outline text-sm text-[#1c1b19]">
                  <Outline onItemClick={({ pageNumber: p }) => p && goTo(p)} />
                </div>
              ) : (
                <p className="p-3 text-sm text-[#5d584f]">{t.reader.noOutline}</p>
              )}
            </div>
          </aside>
        )}

        {/* Zone de lecture */}
        <div
          ref={setAreaNode}
          onScroll={flip ? undefined : onScroll}
          className={`relative min-h-0 flex-1 p-3 sm:p-6 ${flip ? "overflow-hidden" : "overflow-auto"}`}
        >
          {error ? (
            <div className="py-24 text-center text-[#5d584f]">
              <p className="mb-2">{t.reader.cannotDisplay}</p>
              <p className="text-sm">{error}</p>
            </div>
          ) : flip && area.w > 0 && numPages > 0 ? (
            <div className="flex h-full items-center justify-center">
              <FlipBook
                key={`${flipLayout.w}x${flipLayout.h}-${flipLayout.portrait ? "p" : "l"}-${flipBase}`}
                ref={flipRef}
                width={flipLayout.w}
                height={flipLayout.h}
                size="fixed"
                minWidth={120}
                maxWidth={2000}
                minHeight={160}
                maxHeight={2400}
                showCover={flipBase === 0}
                mobileScrollSupport={false}
                flippingTime={650}
                drawShadow
                maxShadowOpacity={0.35}
                usePortrait={flipLayout.portrait}
                startPage={Math.max(0, flipCurRef.current - flipBase)}
                className="flip-book drop-shadow-[0_18px_30px_rgba(20,20,30,0.25)]"
                style={FLIP_STYLE}
                onFlip={onFlip}
                onChangeState={onFlipState}
              >
                {flipPages}
              </FlipBook>
            </div>
          ) : area.w > 0 && rows.length > 0 ? (
            <div className="flex flex-col items-center" style={{ gap }}>
              {rows.map((pages, r) => (
                <div key={r} className="flex shrink-0 items-start" style={{ height: slotH, gap }}>
                  {r >= range[0] && r <= range[1]
                    ? pages.map((n) => (
                        <Page key={`p-${n}-${pageWidth}-${showText}`} pageNumber={n} {...pageProps} />
                      ))
                    : pages.map((n) => (
                        <div key={n} className="rounded-sm bg-white/70" style={{ width: pageWidth, height: slotH }} />
                      ))}
                </div>
              ))}
            </div>
          ) : (
            <div className="flex justify-center">{pageLoader}</div>
          )}

          {/* Astuce à la première ouverture du Flip Book */}
          {flip && hint && (
            <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center px-4">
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
        </div>
      </Document>

      {/* Barre de navigation flottante : précédent, page, progression, suivant */}
      <footer className="flex justify-center px-3 pb-3 pt-1">
        <div className="flex w-full max-w-[760px] items-center gap-3 rounded-full border border-[#e6dfd2] bg-white px-2 py-1.5 shadow-lg shadow-black/10">
          <button
            type="button"
            onClick={goPrev}
            disabled={pageNumber <= 1}
            className={`${iconBtn} rounded-full`}
            title={t.reader.prevKey}
            aria-label={t.reader.prevKey}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="shrink-0 text-sm tabular-nums text-[#1c1b19]">
            {pageLabel} / {numPages || "…"}
          </span>
          <input
            type="range"
            min={1}
            max={Math.max(1, numPages)}
            value={pageNumber}
            onChange={(e) => goTo(Number(e.target.value))}
            className="h-1.5 min-w-0 flex-1 cursor-pointer appearance-none rounded-full bg-[#e6dfd2] accent-[#fca311]"
            aria-label={t.reader.progress}
          />
          <span className="w-10 shrink-0 text-right text-sm font-semibold tabular-nums text-[#b45f06]">
            {Math.round(progress)}%
          </span>
          <button
            type="button"
            onClick={goNext}
            disabled={atEnd}
            className={`${iconBtn} rounded-full`}
            title={t.reader.nextKey}
            aria-label={t.reader.nextKey}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
