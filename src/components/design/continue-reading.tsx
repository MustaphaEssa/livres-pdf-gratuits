"use client";

import { useEffect, useState } from "react";
import Link from "@/i18n/navigation";
import { useI18n } from "@/components/i18n-provider";
import { fmt, authorLabel } from "@/i18n/format";
import BookCover from "./book-cover";
import Icon, { I } from "./icon";
import {
  type ReadingEntry,
  getReading,
  getReadingList,
  isFinished,
  isSignedIn,
  onReadingChange,
  removeReading,
  syncReading,
} from "@/lib/reading-progress";

/**
 * Texte d'un bouton « Lire en ligne » : devient « Reprendre · p. 42 » quand une
 * lecture de ce livre est en cours dans ce navigateur. Rendu serveur = texte par défaut.
 */
export function ResumeLabel({ slug, fallback }: { slug: string; fallback: string }) {
  const { t } = useI18n();
  const [entry, setEntry] = useState<ReadingEntry | null>(null);
  useEffect(() => {
    const read = () => setEntry(getReading(slug));
    read();
    syncReading();
    return onReadingChange(read);
  }, [slug]);
  if (!entry || entry.page <= 1 || isFinished(entry)) return <>{fallback}</>;
  return <>{fmt(t.resume.resumePage, { page: entry.page })}</>;
}

/** Livres commencés et non terminés, le plus récent d'abord ; synchronisés avec le compte. */
function useReadingList(limit: number) {
  const [list, setList] = useState<ReadingEntry[]>([]);
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  useEffect(() => {
    const read = () => {
      setList(getReadingList().filter((e) => e.title && !isFinished(e)).slice(0, limit));
      setSignedIn(isSignedIn());
    };
    read();
    syncReading();
    return onReadingChange(read);
  }, [limit]);
  return { list, signedIn };
}

/** Bandeau d'accueil : rappel compact du dernier livre commencé, visible sans défiler. */
export function ResumeChip() {
  const { t } = useI18n();
  const { list } = useReadingList(1);
  const e = list[0];
  if (!e) return null;
  return (
    <Link href={`/livre/${e.slug}/lire`} className="resume-chip">
      <Icon d={I.bookmark} size={16} />
      <span className="resume-chip-text">
        {t.resume.resume} <strong dir="auto">« {e.title} »</strong>
        <span className="resume-chip-page"> · {fmt(t.resume.page, { page: e.page })}</span>
      </span>
      <Icon d={I.arrow} size={16} />
    </Link>
  );
}

/**
 * Bloc « Reprendre la lecture » (accueil, /compte) : livres commencés (rien n'est affiché
 * s'il n'y en a pas, sauf `emptyText`). Propose aux anonymes de créer un compte.
 */
export default function ContinueReading({
  limit = 4,
  className = "section wrap",
  emptyText,
  showHead = true,
}: {
  limit?: number;
  className?: string;
  /** Texte affiché quand la liste est vide (sinon le bloc est masqué). */
  emptyText?: string;
  showHead?: boolean;
}) {
  const { t } = useI18n();
  const { list, signedIn } = useReadingList(limit);

  if (list.length === 0) {
    return emptyText ? <p className="continue-empty">{emptyText}</p> : null;
  }

  return (
    <section className={`${className} continue-reading`} aria-labelledby={showHead ? "continue-title" : undefined} aria-label={showHead ? undefined : t.resume.title}>
      {showHead && (
        <div className="section-head">
          <div>
            <div className="eyebrow">{t.resume.eyebrow}</div>
            <h2 id="continue-title">{t.resume.title}</h2>
          </div>
        </div>
      )}
      <ul className="continue-grid">
        {list.map((e) => {
          const pct = e.total > 0 ? Math.min(100, Math.round((e.page / e.total) * 100)) : 0;
          const href = `/livre/${e.slug}/lire`;
          return (
            <li key={e.slug} className="continue-card">
              <Link href={href} className="continue-cover" tabIndex={-1} aria-hidden="true">
                <BookCover book={e} mini />
              </Link>
              <div className="continue-body">
                <Link href={href} className="book-title" dir="auto">
                  {e.title}
                </Link>
                <span className="book-author" dir="auto">
                  {authorLabel(t, e.author)}
                </span>
                {e.total > 0 && (
                  <div
                    className="continue-bar"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={pct}
                    aria-label={t.reader.progress}
                  >
                    <span style={{ width: `${pct}%` }} />
                  </div>
                )}
                <div className="continue-foot">
                  <span className="continue-page">
                    {e.total > 0
                      ? fmt(t.resume.pageOf, { page: e.page, total: e.total })
                      : fmt(t.resume.page, { page: e.page })}
                  </span>
                  <Link href={href} className="link-arrow continue-go">
                    {t.resume.resume} <Icon d={I.arrow} />
                  </Link>
                </div>
              </div>
              <button
                type="button"
                className="continue-remove"
                onClick={() => removeReading(e.slug)}
                aria-label={fmt(t.resume.remove, { title: e.title })}
                title={fmt(t.resume.remove, { title: e.title })}
              >
                <Icon d={I.close} size={16} />
              </button>
            </li>
          );
        })}
      </ul>
      {signedIn === false && (
        <p className="continue-hint">
          {t.resume.syncHint}{" "}
          <Link href="/auth/inscription" className="continue-hint-link">
            {t.resume.createAccount}
          </Link>
        </p>
      )}
    </section>
  );
}
