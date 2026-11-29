"use client";

import { useI18n } from "@/components/i18n-provider";
import { fmt } from "@/i18n/format";
import { useState, useRef, useEffect, useCallback, useMemo } from "react";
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

interface PdfViewerProps {
  pdfUrl: string;
  title: string;
  onClose: () => void;
  initialPage?: number;
  onPageChange?: (page: number, total: number) => void;
}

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
// double-page, zoom/ajustement, slider de progression, plein écran, téléchargement.
export function PdfViewer({ pdfUrl, title, onClose, initialPage = 1, onPageChange }: PdfViewerProps) {
  const { t } = useI18n();
  const rootRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(Math.max(1, initialPage));
  const [pageInput, setPageInput] = useState(String(Math.max(1, initialPage)));
  const [zoom, setZoom] = useState(1);
  const [fitMode, setFitMode] = useState<"width" | "page">("width");
  const [area, setArea] = useState({ w: 0, h: 0 });
  const [dpr, setDpr] = useState(1);
  const [showText, setShowText] = useState(false);
  const [spread, setSpread] = useState(false); // double-page
  const [sidebar, setSidebar] = useState(false);
  const [tab, setTab] = useState<"pages" | "outline">("pages");
  const [hasOutline, setHasOutline] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Mode « Flip Book » (pages qui se tournent)
  const [flip, setFlip] = useState(false);
  const [aspect, setAspect] = useState(1.414); // hauteur/largeur d'une page (A4 par défaut)
  const [flipCur, setFlipCur] = useState(Math.max(0, initialPage - 1));
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const flipRef = useRef<any>(null);
  // Pages pré-rendues en IMAGE pour un flip fluide (bien plus léger à animer
  // qu'un canvas react-pdf vivant).
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pdfDocRef = useRef<any>(null);
  const renderingRef = useRef<Set<number>>(new Set());
  const [pageImgs, setPageImgs] = useState<Record<number, string>>({});

  // Réglages au montage (indépendants du chargement du PDF)
  useEffect(() => {
    setDpr(Math.min(2, window.devicePixelRatio || 1));
    setSpread(window.innerWidth >= 1100);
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
  // Largeur de rendu d'UNE page selon le mode d'ajustement + zoom
  const pageWidth = useMemo(() => {
    const gutter = cols === 2 ? 24 : 0;
    const avail = (area.w || MAX_WIDTH) - 48 - gutter;
    const base =
      fitMode === "width"
        ? Math.min(avail / cols, MAX_WIDTH)
        : // fit-page : largeur déduite d'une hauteur dispo et d'un ratio A4 (~1.414)
          Math.min(((area.h || 800) - 48) / 1.414, avail / cols, MAX_WIDTH);
    return Math.max(180, Math.floor(base * zoom));
  }, [area, cols, fitMode, zoom]);

  // Dimensions d'UNE page pour le mode Flip Book (deux pages = un livre ouvert)
  const flipSize = useMemo(() => {
    const maxH = (area.h || 800) - 40;
    const maxWPer = ((area.w || 900) - 60) / 2;
    const w = Math.max(160, Math.floor(Math.min(maxWPer, maxH / aspect)));
    return { w, h: Math.floor(w * aspect) };
  }, [area, aspect]);

  // Rend une page en image (JPEG) une seule fois, puis la met en cache — pour
  // que le mode flip anime des images statiques (fluide) plutôt que des canvas.
  const renderPageImage = useCallback(
    async (n: number, w: number) => {
      const pdf = pdfDocRef.current;
      if (!pdf || n < 1 || n > numPages || renderingRef.current.has(n) || w < 40) return;
      renderingRef.current.add(n);
      try {
        const page = await pdf.getPage(n);
        const base = page.getViewport({ scale: 1 });
        const scale = (w * Math.min(2, dpr)) / base.width;
        const vp = page.getViewport({ scale });
        const canvas = document.createElement("canvas");
        canvas.width = Math.ceil(vp.width);
        canvas.height = Math.ceil(vp.height);
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        await page.render({ canvasContext: ctx, viewport: vp }).promise;
        setPageImgs((m) => (m[n] ? m : { ...m, [n]: canvas.toDataURL("image/jpeg", 0.82) }));
      } catch {
        renderingRef.current.delete(n); // autorise une nouvelle tentative
      }
    },
    [numPages, dpr]
  );

  // Pré-rend une fenêtre de pages autour de la page courante (mode flip)
  useEffect(() => {
    if (!flip || !numPages || !flipSize.w) return;
    const from = Math.max(1, flipCur - 1);
    const to = Math.min(numPages, flipCur + 4);
    for (let p = from; p <= to; p++) renderPageImage(p, flipSize.w);
  }, [flip, flipCur, numPages, flipSize.w, renderPageImage]);

  const goTo = useCallback(
    (n: number) => {
      const clamped = Math.max(1, Math.min(numPages || n, n));
      if (flip && flipRef.current) {
        try {
          flipRef.current.pageFlip().turnToPage(clamped - 1);
        } catch {
          /* ignore */
        }
        return; // onFlip met à jour l'état
      }
      setPageNumber(clamped);
      setPageInput(String(clamped));
      onPageChange?.(clamped, numPages);
      areaRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    },
    [numPages, onPageChange, flip]
  );
  const step = cols;
  const goPrev = useCallback(() => {
    if (flip && flipRef.current) {
      try {
        flipRef.current.pageFlip().flipPrev();
      } catch {
        /* ignore */
      }
      return;
    }
    goTo(pageNumber - step);
  }, [goTo, pageNumber, step, flip]);
  const goNext = useCallback(() => {
    if (flip && flipRef.current) {
      try {
        flipRef.current.pageFlip().flipNext();
      } catch {
        /* ignore */
      }
      return;
    }
    goTo(pageNumber + step);
  }, [goTo, pageNumber, step, flip]);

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

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else rootRef.current?.requestFullscreen?.().catch(() => {});
  }, []);

  const rightPage = spread && pageNumber + 1 <= numPages ? pageNumber + 1 : null;
  const progress = numPages > 0 ? (pageNumber / numPages) * 100 : 0;

  const pageLoader = (
    <div className="flex items-center gap-2 py-24 text-[#5d584f]">
      <Loader2 className="h-5 w-5 animate-spin" /> {t.reader.loading}
    </div>
  );
  const iconBtn =
    "inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#1c1b19] transition-colors hover:bg-[#f1e9da] disabled:opacity-30 disabled:hover:bg-transparent";
  const activeBtn = "bg-[#e8ebf8] text-[#2d3fa6]";

  const pageProps = {
    width: pageWidth,
    devicePixelRatio: dpr,
    renderTextLayer: showText,
    renderAnnotationLayer: showText,
    loading: pageLoader,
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
      <header className="flex items-center gap-2 border-b border-[#e6dfd2] bg-white px-3 py-2">
        <button
          type="button"
          onClick={() => setSidebar((v) => !v)}
          title={t.reader.thumbnails}
          className={`${iconBtn} ${sidebar ? activeBtn : ""}`}
        >
          <PanelLeft className="h-5 w-5" />
        </button>
        <div className="mr-1 flex min-w-0 items-center gap-2 text-[#1c1b19]">
          <BookOpen className="hidden h-5 w-5 shrink-0 text-[#2d3fa6] sm:block" />
          <span className="truncate text-sm font-semibold" style={{ fontFamily: "var(--ma-serif)" }}>
            {title}
          </span>
        </div>

        <div className="ml-auto flex items-center gap-1">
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

          <button
            type="button"
            onClick={() => setFitMode((m) => (m === "width" ? "page" : "width"))}
            title={fitMode === "width" ? t.reader.fitPage : t.reader.fitWidth}
            className={iconBtn}
          >
            <span className="text-[11px] font-semibold">
              {fitMode === "width" ? "↔" : "⤢"}
            </span>
          </button>
          <button type="button" onClick={() => setZoom((s) => Math.max(0.5, +(s - 0.15).toFixed(2)))} title={t.reader.zoomOut} className={iconBtn}>
            <ZoomOut className="h-4 w-4" />
          </button>
          <span className="w-10 text-center text-xs text-[#5d584f]">{Math.round(zoom * 100)}%</span>
          <button type="button" onClick={() => setZoom((s) => Math.min(3, +(s + 0.15).toFixed(2)))} title={t.reader.zoomIn} className={iconBtn}>
            <ZoomIn className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              setFlipCur(Math.max(0, pageNumber - 1));
              setFlip((v) => !v);
            }}
            title={t.reader.flipBook}
            className={`ml-1 inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-sm font-medium transition-colors ${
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
            className={`${iconBtn} hidden md:inline-flex ${spread ? activeBtn : ""}`}
            disabled={flip}
          >
            {spread ? <Square className="h-4 w-4" /> : <Columns2 className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setShowText((v) => !v)}
            title={t.reader.textSelect}
            className={`${iconBtn} hidden md:inline-flex ${showText ? activeBtn : ""}`}
          >
            <TextCursor className="h-4 w-4" />
          </button>
          <button type="button" onClick={toggleFullscreen} title={t.reader.fullscreen} className={iconBtn}>
            {fullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
          <a
            href={pdfUrl}
            download
            title={t.reader.download}
            className="ml-1 inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#2d3fa6] px-3 text-sm font-semibold text-white hover:bg-[#25348a]"
          >
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">PDF</span>
          </a>
          <button type="button" onClick={onClose} title={t.reader.close} className={iconBtn}>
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
          // Livre ouvert : mémorise la position de départ avec le nombre total de pages
          onPageChange?.(Math.min(pageNumber, pdf.numPages), pdf.numPages);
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
        loading={<div className="flex flex-1 items-center justify-center">{pageLoader}</div>}
        error={
          <div className="flex flex-1 items-center justify-center py-24 text-center text-[#5d584f]">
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
                        active={n === pageNumber || n === rightPage}
                        onClick={() => goTo(n)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="p-4">{pageLoader}</div>
                )
              ) : hasOutline ? (
                <div className="pdf-outline text-sm text-[#1c1b19]">
                  <Outline
                    onItemClick={({ pageNumber: p }) => p && goTo(p)}
                  />
                </div>
              ) : (
                <p className="p-3 text-sm text-[#5d584f]">{t.reader.noOutline}</p>
              )}
            </div>
          </aside>
        )}

        {/* Zone de lecture */}
        <div ref={setAreaNode} className="flex min-h-0 flex-1 items-start justify-center overflow-auto p-6">
          {error ? (
            <div className="py-24 text-center text-[#5d584f]">
              <p className="mb-2">{t.reader.cannotDisplay}</p>
              <p className="text-sm">{error}</p>
            </div>
          ) : flip && area.w > 0 && numPages > 0 ? (
            <div className="flex w-full items-center justify-center">
              <FlipBook
                key={`${flipSize.w}x${flipSize.h}`}
                ref={flipRef}
                width={flipSize.w}
                height={flipSize.h}
                size="fixed"
                minWidth={160}
                maxWidth={2000}
                minHeight={200}
                maxHeight={2400}
                showCover
                mobileScrollSupport
                flippingTime={550}
                drawShadow
                maxShadowOpacity={0.35}
                usePortrait={(area.w || 900) < flipSize.w * 2 + 60}
                startPage={Math.max(0, Math.min(numPages - 1, pageNumber - 1))}
                className="flip-book shadow-2xl shadow-black/30"
                style={{}}
                onFlip={(e: { data: number }) => {
                  const p = e.data + 1;
                  setFlipCur(e.data);
                  setPageNumber(p);
                  setPageInput(String(p));
                  onPageChange?.(p, numPages);
                }}
              >
                {Array.from({ length: numPages }, (_, i) => i + 1).map((n) => (
                  <div key={n} className="bg-white" style={{ width: flipSize.w, height: flipSize.h }}>
                    {pageImgs[n] ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={pageImgs[n]}
                        alt={fmt(t.common.page, { n })}
                        draggable={false}
                        style={{ width: flipSize.w, height: flipSize.h, display: "block" }}
                      />
                    ) : (
                      <div
                        className="flex items-center justify-center text-[#c9bfae]"
                        style={{ height: flipSize.h }}
                      >
                        <Loader2 className="h-5 w-5 animate-spin" />
                      </div>
                    )}
                  </div>
                ))}
              </FlipBook>
            </div>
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
      <footer className="flex items-center gap-3 border-t border-[#e6dfd2] bg-white px-4 py-2.5">
        <button type="button" onClick={goPrev} disabled={pageNumber <= 1} className={iconBtn} title={t.reader.prevKey}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <span className="shrink-0 text-sm tabular-nums text-[#1c1b19]">
          {rightPage ? `${pageNumber}–${rightPage}` : pageNumber} / {numPages || "…"}
        </span>
        <input
          type="range"
          min={1}
          max={Math.max(1, numPages)}
          value={pageNumber}
          onChange={(e) => goTo(Number(e.target.value))}
          className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-[#e6dfd2] accent-[#2d3fa6]"
          aria-label={t.reader.progress}
        />
        <span className="w-10 shrink-0 text-right text-sm tabular-nums text-[#5d584f]">
          {Math.round(progress)}%
        </span>
        <button
          type="button"
          onClick={goNext}
          disabled={numPages > 0 && pageNumber >= numPages}
          className={iconBtn}
          title={t.reader.nextKey}
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </footer>
    </div>
  );
}
