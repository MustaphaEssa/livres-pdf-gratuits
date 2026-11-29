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
  onReadingChange,
  removeReading,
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
    return onReadingChange(read);
  }, [slug]);
  if (!entry || entry.page <= 1 || isFinished(entry)) return <>{fallback}</>;
  return <>{fmt(t.resume.resumePage, { page: entry.page })}</>;
}

/** Accueil : livres commencés dans ce navigateur (rien n'est affiché s'il n'y en a pas). */
export default function ContinueReading() {
  const { t } = useI18n();
  const [list, setList] = useState<ReadingEntry[]>([]);
  useEffect(() => {
    const read = () => setList(getReadingList().filter((e) => e.title && !isFinished(e)).slice(0, 4));
    read();
    return onReadingChange(read);
  }, []);

  if (list.length === 0) return null;

  return (
    <section className="section wrap continue-reading" aria-labelledby="continue-title">
      <div className="section-head">
        <div>
          <div className="eyebrow">{t.resume.eyebrow}</div>
          <h2 id="continue-title">{t.resume.title}</h2>
        </div>
      </div>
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
    </section>
  );
}
