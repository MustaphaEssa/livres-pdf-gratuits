"use client";

import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy } from "pdfjs-dist";
import { Loader2, Search, X } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import { fmt, plural } from "@/i18n/format";

const MAX_RESULTS = 200;
const SNIPPET = 40; // caractères gardés de part et d'autre du mot trouvé

/** Minuscules sans accents : « Été » trouve « ete », « ÉTÉ » et « été ». */
function fold(s: string) {
  return s.normalize("NFD").replace(/[\u0300-\u036f\u064b-\u065f]/g, "").toLowerCase();
}

// Texte de chaque page, gardé le temps que le livre est ouvert
const texts = new WeakMap<PDFDocumentProxy, Map<number, string>>();

async function pageText(pdf: PDFDocumentProxy, n: number) {
  let pages = texts.get(pdf);
  if (!pages) texts.set(pdf, (pages = new Map()));
  const hit = pages.get(n);
  if (hit !== undefined) return hit;
  let text = "";
  try {
    const page = await pdf.getPage(n);
    const content = await page.getTextContent();
    text = content.items
      .map((it) => ("str" in it ? it.str + (it.hasEOL ? " " : "") : ""))
      .join("")
      .replace(/\s+/g, " ")
      .trim();
  } catch {
    /* page illisible */
  }
  pages.set(n, text);
  return text;
}

export interface SearchHit {
  page: number;
  before: string;
  match: string;
  after: string;
}

interface Props {
  pdf: PDFDocumentProxy;
  numPages: number;
  /** Page en cours (encadrée dans la liste) */
  current: number;
  goTo: (page: number) => void;
  /** Recherche gardée quand on change d'onglet */
  query: string;
  setQuery: (q: string) => void;
}

/**
 * Recherche dans le texte du livre, page après page, sans bloquer la lecture.
 * Ne marche que pour les PDF qui contiennent du texte (pas les scans sans OCR).
 */
export function SearchPanel({ pdf, numPages, current, goTo, query, setQuery }: Props) {
  const { t, locale } = useI18n();
  const r = t.reader;
  const input = useRef<HTMLInputElement>(null);
  const [hits, setHits] = useState<SearchHit[]>([]);
  const [scanned, setScanned] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    input.current?.focus();
  }, []);

  useEffect(() => {
    const needle = fold(query.trim());
    setHits([]);
    setScanned(0);
    if (needle.length < 2) {
      setRunning(false);
      return;
    }
    let cancelled = false;
    setRunning(true);
    const timer = setTimeout(async () => {
      const found: SearchHit[] = [];
      for (let n = 1; n <= numPages && !cancelled; n++) {
        const raw = await pageText(pdf, n);
        const folded = fold(raw);
        // fold() garde la longueur pour le latin courant : les positions concordent
        const sameLength = folded.length === raw.length;
        let from = 0;
        for (;;) {
          const i = folded.indexOf(needle, from);
          if (i < 0 || found.length >= MAX_RESULTS) break;
          const src = sameLength ? raw : folded;
          found.push({
            page: n,
            before: (i > SNIPPET ? "…" : "") + src.slice(Math.max(0, i - SNIPPET), i),
            match: src.slice(i, i + needle.length),
            after: src.slice(i + needle.length, i + needle.length + SNIPPET) + (i + needle.length + SNIPPET < src.length ? "…" : ""),
          });
          from = i + needle.length;
        }
        if (n % 10 === 0 || n === numPages) {
          if (cancelled) return;
          setHits([...found]);
          setScanned(n);
          await new Promise((res) => setTimeout(res, 0)); // rend la main au navigateur
        }
        if (found.length >= MAX_RESULTS) break;
      }
      if (!cancelled) {
        setHits([...found]);
        setRunning(false);
      }
    }, 300);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, pdf, numPages]);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="border-b border-(--rd-border) p-2">
        <div className="flex items-center gap-1.5 rounded-lg border border-(--rd-border) bg-(--rd-bg) px-2 focus-within:border-(--rd-accent)">
          <Search className="h-4 w-4 shrink-0 text-(--rd-muted)" aria-hidden="true" />
          <input
            ref={input}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={r.searchPlaceholder}
            aria-label={r.searchPlaceholder}
            className="h-9 min-w-0 flex-1 bg-transparent text-sm outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                input.current?.focus();
              }}
              aria-label={r.searchClear}
              className="rounded p-0.5 text-(--rd-muted) hover:text-(--rd-text)"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <p className="mt-1.5 flex items-center gap-1.5 px-1 text-xs text-(--rd-muted)" aria-live="polite">
          {running && <Loader2 className="h-3 w-3 animate-spin" />}
          {query.trim().length < 2
            ? r.searchHint
            : running
              ? fmt(r.searchProgress, { n: scanned, total: numPages })
              : hits.length
                ? plural(locale, r.searchResults, hits.length, { n: hits.length >= MAX_RESULTS ? `${MAX_RESULTS}+` : hits.length })
                : r.searchNone}
        </p>
      </div>
      <ul className="min-h-0 flex-1 overflow-y-auto">
        {hits.map((h, i) => (
          <li key={`${h.page}-${i}`}>
            <button
              type="button"
              onClick={() => goTo(h.page)}
              className={`block w-full border-b border-(--rd-border) px-3 py-2 text-start text-xs leading-snug hover:bg-(--rd-hover) ${
                h.page === current ? "bg-(--rd-accent-soft)" : ""
              }`}
            >
              <span className="mb-0.5 block font-semibold text-(--rd-muted)">{fmt(t.common.page, { n: h.page })}</span>
              <span dir="auto">
                {h.before}
                <mark className="rounded-sm bg-[#fca311]/40 px-0.5 text-inherit">{h.match}</mark>
                {h.after}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
