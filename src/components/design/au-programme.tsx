import BookCover from "@/components/design/book-cover";
import StudyExplorer from "@/components/design/study-explorer";
import { ZelligePattern } from "@/components/design/patterns";
import { STUDY_HOME_UI } from "@/content/study-home-i18n";
import { PROGRAMMES_UI, localizedProgrammes, punctuation, type ProgrammesLocale } from "@/content/study-programmes-i18n";
import { localizePath } from "@/i18n/config";
import type { ExplorerWork } from "@/lib/study-explorer";

/** Section « Au programme » de l'accueil, dans les langues où les programmes sont traduits. */
export default function AuProgramme({ works, locale }: { works: ExplorerWork[]; locale: ProgrammesLocale }) {
  const ui = STUDY_HOME_UI[locale];
  const { sep } = PROGRAMMES_UI[locale];
  const { stop, comma } = punctuation(locale);
  const bookHref = (slug: string) => localizePath(locale, `/livre/${slug}`);
  return (
    <section className="ap" aria-labelledby="bac-title">
      <ZelligePattern id="z-programme" className="fade" />
      <div className="wrap ap-inner">
        <header className="ap-head">
          <div className="eyebrow">{ui.eyebrow}</div>
          <h2 id="bac-title">{ui.title}</h2>
          <p>{ui.lead}</p>
        </header>
        <StudyExplorer
          ui={ui}
          stop={stop}
          programmesHref={localizePath(locale, "/preparer")}
          countries={[...new Set(works.map((w) => w.country))].sort(new Intl.Collator(locale).compare)}
          programmes={localizedProgrammes(locale).map(({ id, country, stage, title, source }) => ({
            id,
            country,
            stage,
            title,
            source,
          }))}
          items={works.map((w) => ({
            key: `${w.country}|${w.title}`,
            country: w.country,
            stages: w.stages,
            card: (
              <article className="ap-card">
                {/* Même destination que le titre : ignorée au clavier et par les lecteurs d'écran */}
                <a href={bookHref(w.book.slug)} className="ap-cover" tabIndex={-1} aria-hidden="true">
                  <BookCover book={w.book} />
                </a>
                <h3 dir="auto">
                  <a href={bookHref(w.book.slug)}>{w.title}</a>
                </h3>
                <p className="ap-author">{w.author}</p>
                {(w.note || w.inLanguage) && (
                  <p className="ap-note">{[w.note, w.inLanguage].filter(Boolean).join(comma)}</p>
                )}
                <div className="ap-actions">
                  {w.ready ? (
                    <a href={w.href} className="btn btn-gold" aria-label={`${ui.study}${sep}${w.title}`}>
                      {ui.study}
                    </a>
                  ) : (
                    <span className="ap-soon">{ui.soon}</span>
                  )}
                  <a href={bookHref(w.book.slug)} className="ap-read" aria-label={`${ui.read}${sep}${w.title}`}>
                    {ui.read}
                  </a>
                </div>
              </article>
            ),
          }))}
        />
        <p className="ap-report">
          {ui.report}{" "}
          <a href={`${localizePath(locale, "/contact")}?sujet=${encodeURIComponent(ui.reportSubject)}`}>{ui.reportLink}</a>
          {stop}
        </p>
      </div>
    </section>
  );
}
