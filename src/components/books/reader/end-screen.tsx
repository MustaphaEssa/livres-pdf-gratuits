"use client";

import { useEffect, useId, useRef } from "react";
import { CheckCircle2, RotateCcw, ArrowLeft, X } from "lucide-react";
import Link, { useLocalizedHref } from "@/i18n/navigation";
import { useI18n } from "@/components/i18n-provider";
import { fmt } from "@/i18n/format";
import BookCover, { type CoverBook } from "@/components/design/book-cover";
import { ShareButtons } from "@/components/books/share-buttons";
import { useDialog } from "./use-dialog";

// Un seul événement « livre terminé » par livre et par visite
const finished = new Set<string>();

interface Props {
  title: string;
  slug?: string;
  /** Livres à lire ensuite : même auteur d'abord, puis livres proches */
  books: CoverBook[];
  onRestart: () => void;
  onBack: () => void;
  /** Par-dessus la page (une page, deux pages, Feuilleter) ; sinon à la suite du livre */
  overlay?: boolean;
  open?: boolean;
  onDismiss?: () => void;
}

/**
 * Fin du livre : « Vous avez terminé », livres à lire ensuite, partage, relire.
 * À la suite de la dernière page en défilement et en mode texte ; en boîte de
 * dialogue quand on tourne la dernière page dans les modes paginés.
 */
export function EndScreen({ title, slug, books, onRestart, onBack, overlay = false, open = true, onDismiss }: Props) {
  const { t } = useI18n();
  const r = t.reader;
  const href = useLocalizedHref();
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useDialog(overlay && open, () => onDismiss?.(), ref);

  // Statistiques : le livre a été lu jusqu'au bout
  useEffect(() => {
    if (!open || !slug || finished.has(slug)) return;
    finished.add(slug);
    (window as { gtag?: (...args: unknown[]) => void }).gtag?.("event", "book_finished", { book: slug });
  }, [open, slug]);

  if (!open) return null;

  const shareUrl = slug && typeof window !== "undefined" ? `${window.location.origin}${href(`/livre/${slug}`)}` : "";

  const body = (
    <div className="mx-auto w-full max-w-[640px] text-center" style={{ fontFamily: "system-ui, sans-serif" }}>
      <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-(--rd-accent)" aria-hidden="true" />
      <h2 id={titleId} className="text-xl font-semibold" style={{ fontFamily: "var(--ma-serif)" }}>
        {fmt(r.endTitle, { title })}
      </h2>
      <p className="mt-1 text-sm text-(--rd-muted)">{r.endLead}</p>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex h-10 items-center gap-2 rounded-full border border-(--rd-border) bg-(--rd-surface) px-4 text-sm font-medium hover:bg-(--rd-hover)"
        >
          <RotateCcw className="h-4 w-4" /> {r.endRestart}
        </button>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-10 items-center gap-2 rounded-full border border-(--rd-border) bg-(--rd-surface) px-4 text-sm font-medium hover:bg-(--rd-hover)"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {r.endBackToBook}
        </button>
        {shareUrl && <ShareButtons url={shareUrl} title={title} size="sm" />}
      </div>

      {books.length > 0 && (
        <>
          <h3 className="mb-3 mt-8 text-start text-base font-semibold" style={{ fontFamily: "var(--ma-serif)" }}>
            {r.endNext}
          </h3>
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6">
            {books.slice(0, 6).map((b) => (
              <li key={b.slug} className="min-w-0 text-start">
                <Link href={`/livre/${b.slug}`} className="group block" title={b.title}>
                  {/* « ma » : les couvertures dessinées n'ont de style que dans ce contexte */}
                  <div className="ma" style={{ minHeight: 0, background: "transparent" }}>
                    <BookCover book={b} mini={false} className="w-full transition-transform group-hover:-translate-y-0.5" />
                  </div>
                  <span className="mt-1.5 line-clamp-2 text-xs font-medium leading-snug" dir="auto">
                    {b.title}
                  </span>
                  <span className="line-clamp-1 text-[11px] text-(--rd-muted)" dir="auto">
                    {b.author}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );

  if (!overlay) {
    return (
      <section aria-labelledby={titleId} className="mt-10 border-t border-(--rd-border) px-2 pb-24 pt-10">
        {body}
      </section>
    );
  }

  return (
    <div className="fixed inset-0 z-[120] flex items-end justify-center sm:items-center" onClick={onDismiss}>
      <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90dvh] w-full overflow-y-auto rounded-t-2xl bg-(--rd-surface) px-5 pb-8 pt-10 text-(--rd-text) shadow-2xl outline-none sm:max-w-[720px] sm:rounded-2xl"
      >
        <button
          type="button"
          onClick={onDismiss}
          aria-label={r.closePanel}
          title={r.closePanel}
          className="absolute end-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-(--rd-hover)"
        >
          <X className="h-5 w-5" />
        </button>
        {body}
      </div>
    </div>
  );
}
