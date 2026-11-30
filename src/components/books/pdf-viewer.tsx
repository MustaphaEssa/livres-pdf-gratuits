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

interface PdfViewerProps {
  pdfUrl: string;
  title: string;
  onClose: () => void;
  initialPage?: number;
  onPageChange?: (page: number, total: number) => void;
}

/**
 * page-flip réécrit, à CHAQUE image de l'animation, le style de toutes les pages
 * cachées (`display: none` sur ~470 éléments, 60 fois/s) : c'était la cause des
 * saccades sur les gros livres. On remplace cette étape par une version qui ne
 * touche que les pages pas encore cachées (même rendu, quelques écritures par image).
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function speedUpFlipRender(pageFlip: any) {
  const render = pageFlip?.getRender?.();
  if (!render || render.__fastClear) return;
  render.__fastClear = true;
  render.clear = function fastClear() {
    for (const page of this.app.getPageCollection().getPages()) {
      if (page !== this.leftPage && page !== this.rightPage && page !== this.flippingPage && page !== this.bottomPage) {
        const el: HTMLElement = page.getElement();
        if (el.style.display !== "none") el.style.cssText = "display: none";
      }
      if (page.getTemporaryCopy() !== this.flippingPage) page.hideTemporaryCopy();
    }
  };
}

/** Double page « comme un livre » : la page 1 seule, puis 2–3, 4–5… (page de gauche paire). */
const spreadStart = (n: number) => (n <= 1 ? 1 : n % 2 === 0 ? n : n - 1);

// Cache des pages rendues en image pour le Flip Book. Chaque page s'y abonne
// elle-même : l'arrivée d'une image ne re-rend ni le livre ni ses 400 pages.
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

// Page du Flip Book : composant stable (ref transmise à react-pageflip).
const FlipPage = memo(
  forwardRef<HTMLDivElement, { n: number; w: number; h: number; store: ImageStore; alt: string }>(
    function FlipPage({ n, w, h, store, alt }, ref) {
      const src = useSyncExternalStore(
        store.subscribe,
        () => store.get(n),
        () => undefined
      );
      return (
        <div ref={ref} className="bg-white" style={{ width: w, height: h }}>
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} alt={alt} draggable={false} style={{ width: w, height: h, display: "block" }} />
          ) : (
            <div className="flex items-center justify-center text-[#c9bfae]" style={{ height: h }}>
              <Loader2 className="h-5 w-5 animate-spin" />
            </div>
          )}
        </div>
      );
    }
  )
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

// Lecteur PDF immersif : barre latérale (miniatures + sommaire), vue simple ou
// double-page, zoom/ajustement, slider de progression, plein écran, Flip Book.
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

  // Valeurs courantes lues par des callbacks stables (react-pageflip, file de rendu)
  const numPagesRef = useRef(0);
  numPagesRef.current = numPages;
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
  const pad = area.w > 0 && area.w < 640 ? 24 : 48; // marge intérieure de la zone (p-3 / p-6)
  // Largeur de rendu d'UNE page selon le mode d'ajustement + zoom
  const pageWidth = useMemo(() => {
    const gutter = cols === 2 ? 24 : 0;
    const avail = (area.w || MAX_WIDTH) - pad - gutter;
    const base =
      fitMode === "width"
        ? Math.min(avail / cols, MAX_WIDTH)
        : Math.min(((area.h || 800) - pad) / aspect, avail / cols, MAX_WIDTH);
    return Math.max(180, Math.floor(base * zoom));
  }, [area, cols, fitMode, zoom, aspect, pad]);

  // ---------- Navigation ----------
  const rightPage = spread && pageNumber > 1 && pageNumber + 1 <= numPages ? pageNumber + 1 : null;

  // En double page, la page mémorisée est toujours celle de gauche
  useEffect(() => {
    if (spread) setPageNumber((p) => spreadStart(p));
  }, [spread]);

  // Précharge les pages suivantes (requêtes partielles du PDF) pour des pages qui
  // s'affichent sans attendre le réseau.
  useEffect(() => {
    const pdf = pdfDocRef.current;
    if (!pdf || !numPages) return;
    for (let p = pageNumber + 1; p <= Math.min(numPages, pageNumber + 3); p++) pdf.getPage(p).catch(() => {});
  }, [pageNumber, numPages]);

  // ---------- Flip Book ----------
  const [flip, setFlip] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const flipRef = useRef<any>(null);
  const flipStartRef = useRef(0); // page de départ figée à l'ouverture du livre
  const flipCurRef = useRef(0); // index (0-based) de la page affichée
  const flippingRef = useRef(false); // animation en cours : on ne rend rien
  const [store] = useState(createImageStore);

  // Dimensions d'une page : livre ouvert (2 pages) si la place le permet, sinon une
  // seule page qui occupe l'écran (mobile).
  const flipLayout = useMemo(() => {
    const aw = area.w || 900;
    const ah = area.h || 800;
    const landW = Math.floor(Math.min((aw - pad - 16) / 2, (ah - pad) / aspect));
    const portrait = aw < 768 || landW < 260;
    const raw = portrait ? Math.floor(Math.min(aw - pad, (ah - pad) / aspect)) : landW;
    const w = Math.max(120, raw);
    return { w, h: Math.floor(w * aspect), portrait };
  }, [area, aspect, pad]);
  const flipW = flipLayout.w;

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
    }
  }, [store, flipW, dpr]);

  // Nouvelle taille de page : on repart d'un cache vide à la bonne résolution
  useEffect(() => {
    genRef.current++;
    failedRef.current.clear();
    store.clear();
    if (flip) pump();
  }, [flip, flipW, dpr, numPages, store, pump]);
  useEffect(() => () => store.clear(), [store]);

  const syncPage = useCallback((p: number) => {
    setPageNumber(p);
    setPageInput(String(p));
    onPageChangeRef.current?.(p, numPagesRef.current);
  }, []);

  // Callbacks stables : react-pageflip ne se reconstruit pas à chaque page tournée
  const onFlip = useCallback(
    (e: { data: number }) => {
      flipCurRef.current = e.data;
      syncPage(e.data + 1);
    },
    [syncPage]
  );
  // Applique l'accélération dès que le livre est construit (et à chaque reconstruction)
  useEffect(() => {
    if (!flip) return;
    let tries = 0;
    const id = setInterval(() => {
      const pf = flipRef.current?.pageFlip?.();
      if (pf?.getRender?.()) speedUpFlipRender(pf);
      if (pf?.getRender?.()?.__fastClear || ++tries > 40) clearInterval(id);
    }, 50);
    return () => clearInterval(id);
  }, [flip, flipLayout.w, flipLayout.h, flipLayout.portrait, numPages]);

  const onFlipState = useCallback(
    (e: { data: string }) => {
      speedUpFlipRender(flipRef.current?.pageFlip?.());
      flippingRef.current = e.data !== "read";
      if (!flippingRef.current) pump();
    },
    [pump]
  );

  // Les pages du livre ne changent qu'avec le PDF ou la taille : jamais à chaque page
  const flipPages = useMemo(
    () =>
      Array.from({ length: numPages }, (_, i) => (
        <FlipPage
          key={i + 1}
          n={i + 1}
          w={flipLayout.w}
          h={flipLayout.h}
          store={store}
          alt={fmt(t.common.page, { n: i + 1 })}
        />
      )),
    [numPages, flipLayout.w, flipLayout.h, store, t.common.page]
  );

  const toggleFlip = useCallback(() => {
    setFlip((on) => {
      if (!on) {
        flipStartRef.current = Math.max(0, pageNumber - 1);
        flipCurRef.current = flipStartRef.current;
      }
      return !on;
    });
  }, [pageNumber]);

  const goTo = useCallback(
    (n: number) => {
      const total = numPages || n;
      let target = Math.max(1, Math.min(total, n));
      if (flip && flipRef.current) {
        try {
          flipRef.current.pageFlip().turnToPage(target - 1);
        } catch {
          /* ignore */
        }
        flipCurRef.current = target - 1;
        syncPage(target);
        pump();
        return;
      }
      if (spread) target = spreadStart(target);
      syncPage(target);
      areaRef.current?.scrollTo({ top: 0 });
    },
    [numPages, flip, spread, syncPage, pump]
  );
  const goPrev = useCallback(() => {
    if (flip && flipRef.current) {
      try {
        flipRef.current.pageFlip().flipPrev();
      } catch {
        /* ignore */
      }
      return;
    }
    goTo(spread ? (pageNumber <= 2 ? 1 : pageNumber - 2) : pageNumber - 1);
  }, [goTo, pageNumber, spread, flip]);
  const goNext = useCallback(() => {
    if (flip && flipRef.current) {
      try {
        flipRef.current.pageFlip().flipNext();
      } catch {
        /* ignore */
      }
      return;
    }
    goTo(spread ? (pageNumber === 1 ? 2 : pageNumber + 2) : pageNumber + 1);
  }, [goTo, pageNumber, spread, flip]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el?.tagName === "INPUT") return;
      if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goNext();
      } else if (e.key === "Escape") {
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        else onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goPrev, goNext, onClose]);

  // Balayage gauche/droite sur écran tactile (hors Flip Book, qui gère le sien)
  const touchRef = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touchRef.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchRef.current;
    touchRef.current = null;
    const el = areaRef.current;
    if (!start || flip || !el) return;
    // Page plus large que l'écran (zoom) : le geste sert à se déplacer dedans
    if (el.scrollWidth > el.clientWidth + 2) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (dx < 0) goNext();
    else goPrev();
  };

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else rootRef.current?.requestFullscreen?.().catch(() => {});
  }, []);

  const progress = numPages > 0 ? (pageNumber / numPages) * 100 : 0;
  const flipPair = flip && !flipLayout.portrait && pageNumber > 1 && pageNumber + 1 <= numPages;
  const pageLabel = flip
    ? flipPair
      ? `${pageNumber}–${pageNumber + 1}`
      : String(pageNumber)
    : rightPage
      ? `${pageNumber}–${rightPage}`
      : String(pageNumber);
  const atEnd = numPages > 0 && (rightPage ?? (flipPair ? pageNumber + 1 : pageNumber)) >= numPages;

  const pageLoader = (
    <div className="flex items-center gap-2 py-24 text-[#5d584f]">
      <Loader2 className="h-5 w-5 animate-spin" /> {t.reader.loading}
    </div>
  );
  // Page blanche à la bonne taille pendant le rendu : rien ne saute à l'écran
  const pagePlaceholder = (
    <div className="bg-white" style={{ width: pageWidth, height: Math.round(pageWidth * aspect) }} />
  );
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
    className: "overflow-hidden rounded-md bg-white shadow-xl shadow-black/20",
  } as const;

  return (
    <div ref={rootRef} className="fixed inset-0 z-[100] flex flex-col bg-[#faf6ef]">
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
          const start = Math.min(pageNumber, pdf.numPages);
          if (start !== pageNumber) {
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
                      <LazyThumb
                        key={n}
                        pageNumber={n}
                        active={n === pageNumber || n === rightPage || (flipPair && n === pageNumber + 1)}
                        onClick={() => goTo(n)}
                      />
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
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className={`flex min-h-0 flex-1 justify-center overflow-auto p-3 sm:p-6 ${
            flip ? "items-center" : "items-start"
          }`}
        >
          {error ? (
            <div className="py-24 text-center text-[#5d584f]">
              <p className="mb-2">{t.reader.cannotDisplay}</p>
              <p className="text-sm">{error}</p>
            </div>
          ) : flip && area.w > 0 && numPages > 0 ? (
            <FlipBook
              key={`${flipLayout.w}x${flipLayout.h}-${flipLayout.portrait ? "p" : "l"}`}
              ref={flipRef}
              width={flipLayout.w}
              height={flipLayout.h}
              size="fixed"
              minWidth={120}
              maxWidth={2000}
              minHeight={160}
              maxHeight={2400}
              showCover
              mobileScrollSupport
              flippingTime={600}
              drawShadow
              maxShadowOpacity={0.3}
              usePortrait={flipLayout.portrait}
              startPage={flipCurRef.current}
              className="flip-book shadow-2xl shadow-black/30"
              style={FLIP_STYLE}
              onFlip={onFlip}
              onChangeState={onFlipState}
            >
              {flipPages}
            </FlipBook>
          ) : area.w > 0 ? (
            <div className="flex items-start gap-6">
              <Page key={`l-${pageNumber}-${pageWidth}-${showText}`} pageNumber={pageNumber} {...pageProps} />
              {rightPage && (
                <Page key={`r-${rightPage}-${pageWidth}-${showText}`} pageNumber={rightPage} {...pageProps} />
              )}
            </div>
          ) : (
            pageLoader
          )}
        </div>
      </Document>

      {/* Barre inférieure : navigation + slider de progression */}
      <footer className="flex items-center gap-3 border-t border-[#e6dfd2] bg-white px-3 py-2.5 sm:px-4">
        <button
          type="button"
          onClick={goPrev}
          disabled={pageNumber <= 1}
          className={iconBtn}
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
          className="h-1.5 min-w-0 flex-1 cursor-pointer appearance-none rounded-full bg-[#e6dfd2] accent-[#2d3fa6]"
          aria-label={t.reader.progress}
        />
        <span className="w-10 shrink-0 text-right text-sm tabular-nums text-[#5d584f]">
          {Math.round(progress)}%
        </span>
        <button
          type="button"
          onClick={goNext}
          disabled={atEnd}
          className={iconBtn}
          title={t.reader.nextKey}
          aria-label={t.reader.nextKey}
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </footer>
    </div>
  );
}
