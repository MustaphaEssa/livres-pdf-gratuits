"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { Page } from "react-pdf";
import { Loader2 } from "lucide-react";
import type { PDFDocumentProxy } from "pdfjs-dist";
import { reflowPage, type PdfTextItem, type TextBlock } from "./reflow";

const CHUNK = 3; // pages ajoutées à la fois
const MIN_CHARS = 25; // en dessous, un scan est montré en image (planche, page de garde)

export interface PdfTextInfo {
  /** Le fichier contient du texte exploitable */
  hasText: boolean;
  /** PDF généré par le site : texte fiable, mode texte proposé d'office sur téléphone */
  clean: boolean;
}

async function pageText(pdf: PDFDocumentProxy, n: number) {
  const content = await (await pdf.getPage(n)).getTextContent();
  return content.items.map((it) => ("str" in it ? it.str : "")).join("").trim();
}

/** PDF généré par le site (pdfkit) ? */
export async function isGeneratedPdf(pdf: PDFDocumentProxy) {
  const meta = await pdf.getMetadata().catch(() => null);
  return (meta?.info as { Producer?: string } | undefined)?.Producer === "PDFKit";
}

/**
 * Dernière page qui porte du texte, pour les PDF générés : beaucoup se terminent par
 * une série de pages vides ne contenant qu'un numéro. Recherche par dichotomie.
 */
export async function lastTextPage(pdf: PDFDocumentProxy) {
  const filled = async (n: number) => !/^\d*$/.test(await pageText(pdf, n));
  try {
    if (await filled(pdf.numPages)) return pdf.numPages;
    let low = 1;
    let high = pdf.numPages - 1;
    while (low < high) {
      const mid = Math.ceil((low + high) / 2);
      if (await filled(mid)) low = mid;
      else high = mid - 1;
    }
    return low;
  } catch {
    return pdf.numPages;
  }
}

/**
 * Page d'avertissement ajoutée par Google Livres en tête de ses scans (« Usage guidelines »,
 * « À propos de ce livre »…). Elle porte beaucoup de texte même quand le livre n'en a pas.
 */
export function isGoogleNotice(text: string) {
  return (
    /books\.google\.|Google Book Search|Google Recherche de Livres|Google Buchsuche|Ricerca Libri di Google|Búsqueda de libros de Google|Google Livros/i.test(
      text
    ) && text.length > 400
  );
}

/**
 * Première page du livre lui-même : saute les pages d'avertissement de Google Livres
 * (une à trois au début du fichier). 1 si le PDF n'en a pas.
 */
export async function firstContentPage(pdf: PDFDocumentProxy) {
  const max = Math.min(3, pdf.numPages - 1);
  let first = 1;
  for (let p = 1; p <= max; p++) {
    const text = await pageText(pdf, p).catch(() => "");
    if (!isGoogleNotice(text)) break;
    first = p + 1;
  }
  return first;
}

/**
 * Examine quelques pages du livre : un scan sans reconnaissance de texte reste en images.
 * Les pages d'avertissement de Google Livres ne comptent pas, et il faut du texte sur au
 * moins deux pages examinées (une page de titre ou une préface seule ne suffit pas).
 */
export async function hasUsableText(pdf: PDFDocumentProxy, from = 1) {
  const n = pdf.numPages;
  const mid = Math.ceil((from + n) / 2);
  const sample = [
    ...new Set([from + 1, from + 9, mid, mid + 1].map((p) => Math.max(from, Math.min(n, p)))),
  ];
  let chars = 0;
  let pagesWithText = 0;
  for (const p of sample) {
    const text = await pageText(pdf, p).catch(() => "");
    if (isGoogleNotice(text)) continue;
    chars += text.length;
    if (text.length >= MIN_CHARS * 4) pagesWithText++;
  }
  return chars > 200 && pagesWithText >= Math.min(2, sample.length);
}

// Texte déjà extrait, gardé le temps que le livre est ouvert
const cache = new WeakMap<PDFDocumentProxy, Map<number, TextBlock[]>>();

async function loadPage(pdf: PDFDocumentProxy, n: number, clean: boolean, rtl: boolean) {
  let pages = cache.get(pdf);
  if (!pages) cache.set(pdf, (pages = new Map()));
  const hit = pages.get(n);
  if (hit) return hit;
  let blocks: TextBlock[] = [];
  try {
    const page = await pdf.getPage(n);
    const content = await page.getTextContent();
    const items = content.items.filter((i) => "str" in i) as PdfTextItem[];
    blocks = reflowPage(items, page.view[3] - page.view[1], { clean, rtl });
  } catch {
    /* page illisible : montrée en image */
  }
  pages.set(n, blocks);
  return blocks;
}

/** Italiques des textes Gutenberg, notés _ainsi_. */
function emphasis(text: string): ReactNode {
  const parts = text.split(/_([^_]{1,120})_/);
  return parts.length === 1 ? text : parts.map((p, i) => (i % 2 ? <em key={i}>{p}</em> : p));
}

interface Props {
  pdf: PDFDocumentProxy;
  numPages: number;
  /** Page affichée en haut à l'ouverture (le composant est recréé à chaque saut) */
  startPage: number;
  /** Zone de lecture qui défile */
  scroller: RefObject<HTMLDivElement | null>;
  fontSize: number;
  clean: boolean;
  rtl: boolean;
  language?: string | null;
  aspect: number;
  onPage: (page: number) => void;
  labels: { previous: string; loading: string; scanNote: string; page: (n: number) => string };
  /** Affiché sous la dernière page, une fois tout le livre chargé (fin de livre) */
  footer?: ReactNode;
}

/**
 * Texte du livre en défilement continu : quelques pages d'abord, les suivantes au fil
 * de la lecture. La numérotation reste celle du PDF (reprise, marque-pages, statistiques).
 */
export function TextView({
  pdf,
  numPages,
  startPage,
  scroller,
  fontSize,
  clean,
  rtl,
  language,
  aspect,
  onPage,
  labels,
  footer,
}: Props) {
  const [start] = useState(() => Math.max(1, Math.min(numPages, startPage)));
  const [range, setRange] = useState({ from: start, to: Math.min(numPages, start + CHUNK - 1) });
  const [pages, setPages] = useState<Map<number, TextBlock[]>>(() => new Map());
  const [width, setWidth] = useState(0);
  const column = useRef<HTMLDivElement>(null);
  const current = useRef(start);
  const onPageRef = useRef(onPage);
  onPageRef.current = onPage;

  useLayoutEffect(() => {
    if (scroller.current) scroller.current.scrollTop = 0;
    const el = column.current;
    if (!el) return;
    const measure = () => setWidth(el.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [scroller]);

  const fetchPages = useCallback(
    async (from: number, to: number) => {
      const found: [number, TextBlock[]][] = [];
      for (let n = from; n <= to; n++) found.push([n, await loadPage(pdf, n, clean, rtl)]);
      setPages((old) => new Map([...old, ...found]));
    },
    [pdf, clean, rtl]
  );

  useEffect(() => {
    fetchPages(range.from, range.to);
  }, [range, fetchPages]);

  /** Page en cours de lecture, et suite à charger près du bas. */
  const check = useCallback(() => {
    const el = scroller.current;
    const col = column.current;
    if (!el || !col) return;
    const line = el.getBoundingClientRect().top + el.clientHeight * 0.35;
    let page = 0;
    for (const s of col.querySelectorAll<HTMLElement>("[data-page]")) {
      if (page && s.getBoundingClientRect().top > line) break;
      if (s.offsetHeight) page = Number(s.dataset.page);
    }
    // Tout en haut : la première page affichée, même quand elle est courte (page de titre)
    if (el.scrollTop < 8) page = range.from;
    // Tout en bas de la dernière page : le livre est terminé, même si elle est courte
    const atBottom = el.scrollTop > 0 && el.scrollHeight - el.scrollTop - el.clientHeight < 4;
    if (atBottom && range.to === numPages && pages.has(numPages)) page = numPages;
    if (page && page !== current.current) {
      current.current = page;
      onPageRef.current(page);
    }
    if (el.scrollHeight - el.scrollTop - el.clientHeight < el.clientHeight * 1.5) {
      setRange((r) => {
        // On attend la fin du chargement en cours avant d'en demander davantage
        for (let n = r.from; n <= r.to; n++) if (!pages.has(n)) return r;
        return r.to < numPages ? { from: r.from, to: Math.min(numPages, r.to + CHUNK) } : r;
      });
    }
  }, [scroller, pages, numPages, range.from, range.to]);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        check();
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    check();
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [scroller, check]);

  // Pages précédentes : ajoutées au-dessus sans déplacer le texte à l'écran
  const keep = useRef<number | null>(null);
  const before = async () => {
    const from = Math.max(1, range.from - CHUNK);
    await fetchPages(from, range.from - 1);
    const el = scroller.current;
    if (el) keep.current = el.scrollHeight - el.scrollTop;
    setRange((r) => ({ from, to: r.to }));
  };
  useLayoutEffect(() => {
    const el = scroller.current;
    if (el && keep.current !== null) el.scrollTop = el.scrollHeight - keep.current;
    keep.current = null;
  }, [range.from, scroller]);

  const numbers = Array.from({ length: range.to - range.from + 1 }, (_, i) => range.from + i);
  const loading = numbers.some((n) => !pages.has(n));

  return (
    <div
      ref={column}
      lang={language || undefined}
      dir={rtl ? "rtl" : "ltr"}
      className="rd-text mx-auto w-full max-w-[34em] px-2 pb-24 sm:px-4"
      style={{
        fontSize,
        lineHeight: 1.65,
        fontFamily: 'var(--ma-serif, Georgia, "Times New Roman", serif)',
        overflowWrap: "break-word",
      }}
    >
      {!clean && (
        <p className="mb-4 text-center text-[13px] leading-snug text-(--rd-muted)" style={{ fontFamily: "system-ui, sans-serif" }}>
          {labels.scanNote}
        </p>
      )}
      {range.from > 1 && (
        <div className="mb-4 flex justify-center">
          <button
            type="button"
            onClick={before}
            className="rounded-full border border-(--rd-border) bg-(--rd-surface) px-4 py-2 text-sm hover:bg-(--rd-hover)"
            style={{ fontFamily: "system-ui, sans-serif" }}
          >
            {labels.previous}
          </button>
        </div>
      )}
      {numbers.map((n) => {
        const blocks = pages.get(n);
        if (!blocks) return null;
        const chars = blocks.reduce((sum, b) => sum + b.text.length, 0);
        // PDF généré : jamais d'image, le texte est complet
        const image = !clean && chars < MIN_CHARS;
        return (
          <section key={n} data-page={n} aria-label={labels.page(n)}>
            {image ? (
              <div className="my-4 flex justify-center" style={{ minHeight: Math.round(width * aspect) }}>
                {width > 0 && (
                  <Page
                    pageNumber={n}
                    width={width - 16}
                    renderTextLayer={false}
                    renderAnnotationLayer={false}
                    loading=""
                    className="rd-page overflow-hidden rounded-sm bg-white"
                  />
                )}
              </div>
            ) : (
              blocks.map((b, i) =>
                b.kind === "h" ? (
                  <h2 key={i} className="mb-3 mt-7 text-center font-semibold" style={{ fontSize: "1.2em", lineHeight: 1.35 }}>
                    {clean ? emphasis(b.text) : b.text}
                  </h2>
                ) : (
                  <p key={i} className="mb-[0.85em]">
                    {clean ? emphasis(b.text) : b.text}
                  </p>
                )
              )
            )}
          </section>
        );
      })}
      {loading && (
        <div className="flex min-h-[40vh] items-start justify-center gap-2 py-10 text-sm text-(--rd-muted)">
          <Loader2 className="h-5 w-5 animate-spin" /> {labels.loading}
        </div>
      )}
      {!loading && range.to === numPages && footer}
    </div>
  );
}
