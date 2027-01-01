import BookCover from "@/components/design/book-cover";
import StudyExplorer from "@/components/design/study-explorer";
import { ZelligePattern } from "@/components/design/patterns";
import { STUDY_PROGRAMMES } from "@/content/study-programmes";
import type { ExplorerWork } from "@/lib/study-explorer";

/** Section « Au programme » de l'accueil (français seulement). */
export default function AuProgramme({ works }: { works: ExplorerWork[] }) {
  return (
    <section className="ap" aria-labelledby="bac-title">
      <ZelligePattern id="z-programme" className="fade" />
      <div className="wrap ap-inner">
        <header className="ap-head">
          <div className="eyebrow">Au programme</div>
          <h2 id="bac-title">Les livres de vos cours de littérature</h2>
          <p>
            Choisissez un pays : ouvrez l’œuvre, lisez-la en entier et, quand le parcours est prêt, révisez-la avec un
            quiz qui renvoie à la page du livre.
          </p>
        </header>
        <StudyExplorer
          programmes={STUDY_PROGRAMMES.map(({ id, country, stage, title, source }) => ({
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
                <a href={`/livre/${w.book.slug}`} className="ap-cover" tabIndex={-1} aria-hidden="true">
                  <BookCover book={w.book} />
                </a>
                <h3 dir="auto">
                  <a href={`/livre/${w.book.slug}`}>{w.title}</a>
                </h3>
                <p className="ap-author">{w.author}</p>
                {w.note && <p className="ap-note">{w.note}</p>}
                <div className="ap-actions">
                  {w.ready ? (
                    <a href={w.href} className="btn btn-gold" aria-label={`Réviser ${w.title}`}>
                      Réviser
                    </a>
                  ) : (
                    <span className="ap-soon">Parcours à venir</span>
                  )}
                  <a href={`/livre/${w.book.slug}`} className="ap-read" aria-label={`Lire ${w.title}`}>
                    Lire le livre
                  </a>
                </div>
              </article>
            ),
          }))}
        />
        <p className="ap-report">
          Une erreur dans un programme ou une réclamation ?{" "}
          <a href={`/contact?sujet=${encodeURIComponent("Réclamation : section Au programme")}`}>Signalez-la</a>.
        </p>
      </div>
    </section>
  );
}
