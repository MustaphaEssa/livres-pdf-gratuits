"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Outline, Thumbnail } from "react-pdf";
import { Images, List, Bookmark, Loader2, Search, X } from "lucide-react";
import type { PDFDocumentProxy } from "pdfjs-dist";
import { SearchPanel } from "./search-panel";
import { useI18n } from "@/components/i18n-provider";
import { fmt } from "@/i18n/format";

export type SidebarTab = "pages" | "outline" | "bookmarks" | "search";

const THUMB_W = 112;

interface Props {
  /** Par-dessus la page (petits écrans) plutôt qu'à côté */
  overlay: boolean;
  onClose: () => void;
  tab: SidebarTab;
  setTab: (t: SidebarTab) => void;
  numPages: number;
  aspect: number;
  /** Pages affichées (encadrées dans les miniatures) */
  shown: number[];
  goTo: (page: number) => void;
  hasOutline: boolean;
  bookmarks?: number[];
  onRemoveBookmark?: (page: number) => void;
  loader: ReactNode;
  /** Recherche dans le texte : seulement pour les PDF qui en contiennent */
  search?: { pdf: PDFDocumentProxy; query: string; setQuery: (q: string) => void };
}

/** Panneau latéral à onglets : miniatures (virtualisées), sommaire du PDF, marque-pages. */
export function Sidebar({
  overlay,
  onClose,
  tab,
  setTab,
  numPages,
  aspect,
  shown,
  goTo,
  hasOutline,
  bookmarks,
  onRemoveBookmark,
  loader,
  search,
}: Props) {
  const { t } = useI18n();
  const r = t.reader;
  const pick = (p: number) => {
    goTo(p);
    if (overlay) onClose();
  };
  const tabs: { id: SidebarTab; label: string; icon: ReactNode }[] = [
    { id: "pages", label: r.pagesTab, icon: <Images className="h-4 w-4" /> },
    { id: "outline", label: r.outlineTab, icon: <List className="h-4 w-4" /> },
  ];
  if (bookmarks) tabs.push({ id: "bookmarks", label: r.bookmarksTab, icon: <Bookmark className="h-4 w-4" /> });
  if (search) tabs.push({ id: "search", label: r.searchTab, icon: <Search className="h-4 w-4" /> });

  return (
    <aside
      aria-label={r.sidePanel}
      className={`flex ${tab === "search" ? "w-[280px] max-w-[85vw]" : "w-[200px]"} shrink-0 flex-col border-e border-(--rd-border) bg-(--rd-surface) ${
        overlay ? "absolute inset-y-0 start-0 z-30 shadow-2xl" : ""
      }`}
    >
      <div role="tablist" aria-label={r.sidePanel} className="flex items-stretch border-b border-(--rd-border) text-xs">
        {tabs.map((tb) => {
          const on = tab === tb.id;
          return (
            <button
              key={tb.id}
              type="button"
              role="tab"
              aria-selected={on}
              title={tb.label}
              onClick={() => setTab(tb.id)}
              className={`flex min-w-0 flex-1 flex-col items-center gap-0.5 px-1 py-2 ${
                on ? "border-b-2 border-(--rd-accent) font-semibold text-(--rd-accent)" : "text-(--rd-muted) hover:text-(--rd-text)"
              }`}
            >
              {tb.icon}
              <span className="w-full truncate text-center">{tb.label}</span>
            </button>
          );
        })}
        {overlay && (
          <button
            type="button"
            onClick={onClose}
            aria-label={r.closePanel}
            className="flex w-9 shrink-0 items-center justify-center text-(--rd-muted) hover:text-(--rd-text)"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {tab === "search" && search && numPages > 0 ? (
        <SearchPanel
          pdf={search.pdf}
          numPages={numPages}
          current={shown[0] ?? 1}
          goTo={pick}
          query={search.query}
          setQuery={search.setQuery}
        />
      ) : tab === "pages" || tab === "search" ? (
        numPages > 0 ? (
          <ThumbList numPages={numPages} aspect={aspect} active={shown} onPick={pick} />
        ) : (
          <div className="p-4">{loader}</div>
        )
      ) : tab === "outline" ? (
        <div className="min-h-0 flex-1 overflow-y-auto p-2">
          {hasOutline ? (
            <div className="pdf-outline text-sm">
              <Outline onItemClick={({ pageNumber }) => pageNumber && pick(pageNumber)} />
            </div>
          ) : (
            <p className="p-3 text-sm leading-relaxed text-(--rd-muted)">{r.outlineHelp}</p>
          )}
        </div>
      ) : (
        <div className="min-h-0 flex-1 overflow-y-auto p-2">
          {bookmarks && bookmarks.length > 0 ? (
            <ul className="space-y-1">
              {bookmarks.map((p) => (
                <li key={p} className="group flex items-center gap-1 rounded-lg hover:bg-(--rd-hover)">
                  <button
                    type="button"
                    onClick={() => pick(p)}
                    className={`flex min-w-0 flex-1 items-center gap-2 px-2 py-2 text-start text-sm ${
                      shown.includes(p) ? "font-semibold text-(--rd-accent)" : ""
                    }`}
                  >
                    <Bookmark className="h-4 w-4 shrink-0 fill-current text-[#fca311]" aria-hidden="true" />
                    {fmt(t.common.page, { n: p })}
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveBookmark?.(p)}
                    aria-label={`${r.removeBookmark} — ${fmt(t.common.page, { n: p })}`}
                    title={r.removeBookmark}
                    className="me-1 rounded p-1 text-(--rd-muted) opacity-60 hover:text-(--rd-text) group-hover:opacity-100"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-center gap-2 px-3 py-8 text-center">
              <Bookmark className="h-6 w-6 text-(--rd-muted)" aria-hidden="true" />
              <p className="text-sm font-medium">{r.noBookmarks}</p>
              <p className="text-xs leading-relaxed text-(--rd-muted)">{r.noBookmarksHint}</p>
            </div>
          )}
        </div>
      )}
    </aside>
  );
}

/** Miniatures virtualisées : seules celles proches de la zone visible sont rendues. */
function ThumbList({
  numPages,
  aspect,
  active,
  onPick,
}: {
  numPages: number;
  aspect: number;
  active: number[];
  onPick: (p: number) => void;
}) {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const thumbH = Math.round(THUMB_W * aspect);
  const itemH = thumbH + 36; // marges + numéro de page
  const [range, setRange] = useState<[number, number]>([0, 10]);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const first = Math.max(0, Math.floor(el.scrollTop / itemH) - 3);
    const last = Math.min(numPages - 1, Math.ceil((el.scrollTop + el.clientHeight) / itemH) + 3);
    setRange((r) => (r[0] === first && r[1] === last ? r : [first, last]));
  }, [itemH, numPages]);

  // Garde la page en cours visible dans la liste
  const current = active[0] ?? 1;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const top = (current - 1) * itemH;
    if (top < el.scrollTop || top + itemH > el.scrollTop + el.clientHeight) {
      el.scrollTop = Math.max(0, top - el.clientHeight / 2 + itemH / 2);
    }
    update();
  }, [current, itemH, update]);

  const items: ReactNode[] = [];
  for (let i = range[0]; i <= range[1]; i++) {
    const n = i + 1;
    const on = active.includes(n);
    items.push(
      <button
        key={n}
        type="button"
        onClick={() => onPick(n)}
        aria-current={on ? "page" : undefined}
        aria-label={fmt(t.common.page, { n })}
        className={`absolute inset-x-0 flex flex-col items-center gap-1 rounded-lg p-2 transition-colors ${
          on ? "bg-(--rd-accent-soft)" : "hover:bg-(--rd-hover)"
        }`}
        style={{ top: i * itemH, height: itemH - 4 }}
      >
        <span
          className={`rd-page pointer-events-none block overflow-hidden rounded border bg-white ${
            on ? "border-(--rd-accent) ring-2 ring-(--rd-accent)" : "border-(--rd-border)"
          }`}
          style={{ width: THUMB_W, height: thumbH }}
        >
          <Thumbnail
            pageNumber={n}
            width={THUMB_W}
            loading={
              <span className="flex h-full w-full items-center justify-center text-[#c9bfae]">
                <Loader2 className="h-4 w-4 animate-spin" />
              </span>
            }
          />
        </span>
        <span className={`text-xs tabular-nums ${on ? "font-semibold text-(--rd-accent)" : "text-(--rd-muted)"}`}>{n}</span>
      </button>
    );
  }

  return (
    <div ref={ref} onScroll={update} className="min-h-0 flex-1 overflow-y-auto px-2">
      <div className="relative" style={{ height: numPages * itemH }}>
        {items}
      </div>
    </div>
  );
}
