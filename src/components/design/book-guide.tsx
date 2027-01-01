import Link from "@/i18n/navigation";
import { BOOK_GUIDES, readingHours } from "@/content/book-guides";
import { STUDY_PATHS } from "@/content/study-paths";

function hoursLabel(hours: number): string {
  const whole = Math.floor(hours);
  const half = hours % 1 ? " 30" : "";
  return whole === 0 ? "30 minutes" : `${whole} h${half}`;
}

const capitalize = (s: string) => s[0].toUpperCase() + s.slice(1);

const OTHER_LANGS = {
  en: {
    title: "Exam revision",
    text: (t: string) => `A reading plan, a quiz with page references, checked quotes and essay practice for ${t}.`,
    button: (t: string) => `Revise “${t}” for your exam`,
  },
  pt: {
    title: "Preparar o exame",
    text: (t: string) => `Plano de leitura, quiz com a página, citações verificadas e treino oral sobre «${t}».`,
    button: (t: string) => `Preparar «${t}» para o exame`,
  },
  es: {
    title: "Preparar el examen",
    text: (t: string) => `Plan de lectura, test con la página, citas comprobadas y práctica de preguntas sobre «${t}».`,
    button: (t: string) => `Preparar «${t}» para el examen`,
  },
  it: {
    title: "Preparare l'esame",
    text: (t: string) => `Piano di lettura, quiz con la pagina, citazioni verificate e domande per esercitarsi su «${t}».`,
    button: (t: string) => `Preparare «${t}» per l'esame`,
  },
  de: {
    title: "Für die Prüfung lernen",
    text: (t: string) => `Leseplan, Quiz mit Seitenangabe, geprüfte Zitate und Übungsfragen zu „${t}“.`,
    button: (t: string) => `„${t}“ für die Prüfung lernen`,
  },
};

/** Fiches non françaises : lien vers le parcours dans la langue de la page, s'il existe. */
export function StudyPathLink({ slug, canRead, lang }: { slug: string; canRead: boolean; lang: keyof typeof OTHER_LANGS }) {
  const [pathSlug, path] = Object.entries(STUDY_PATHS).find(([, p]) => p.lang === lang && p.bookSlug === slug) ?? [];
  if (!canRead || !path) return null;
  const t = OTHER_LANGS[lang];
  return (
    <section aria-labelledby="revise">
      <h2 id="revise">{t.title}</h2>
      <p className="prose">{t.text(path.title)}</p>
      <p style={{ marginTop: 20 }}>
        <Link href={`/preparer/${pathSlug}`} className="btn btn-gold">
          {t.button(path.title)}
        </Link>
      </p>
    </section>
  );
}

/** Durée, personnages et citations expliquées : fiches françaises qui ont un guide. */
export default function BookGuideSections({ slug, canRead }: { slug: string; canRead: boolean }) {
  const guide = BOOK_GUIDES[slug];
  // Un parcours peut porter sur une œuvre contenue dans un recueil : on cherche par le livre
  const [pathSlug, path] = Object.entries(STUDY_PATHS).find(([, p]) => !p.lang && p.bookSlug === slug) ?? [];
  const studyLink = canRead && path && (
    <p style={{ marginTop: 20 }}>
      <Link href={`/preparer/${pathSlug}`} className="btn btn-gold">
        Réviser « {path.title} » pour le bac
      </Link>
    </p>
  );
  if (!guide)
    return studyLink ? (
      <section aria-labelledby="before-reading">
        <h2 id="before-reading">Pour le bac de français</h2>
        <p className="prose">Planning de lecture, quiz, citations et oral sur « {path.title} », de {path.author}.</p>
        {studyLink}
      </section>
    ) : null;
  return (
    <>
      <section aria-labelledby="before-reading">
        <h2 id="before-reading">Avant de lire</h2>
        <p className="prose">
          <strong>Durée de lecture : environ {hoursLabel(readingHours(guide.words))}.</strong> {guide.level}
        </p>
        <h3 className="guide-sub">Les personnages, sans dévoiler la fin</h3>
        <ul className="guide-people">
          {guide.characters.map((c) => (
            <li key={c.name}>
              <strong>{c.name}</strong> : {c.role}.
            </li>
          ))}
        </ul>
        {studyLink}
      </section>

      <section aria-labelledby="quotes">
        <h2 id="quotes">Citations expliquées</h2>
        <ol className="guide-quotes">
          {guide.quotes.map((q) => (
            <li key={`${q.page}-${q.text}`}>
              <blockquote>« {q.text} »</blockquote>
              <p className="guide-ref">
                {capitalize(q.who ? `${q.who}, ${q.where}` : q.where)}
                {q.ending && <span className="guide-ending">Fin du livre</span>}
              </p>
              <p>{q.meaning}</p>
              {canRead && (
                <Link href={`/livre/${slug}/lire#page=${q.page}`} rel="nofollow">
                  Voir cette phrase dans le livre, page {q.page}
                </Link>
              )}
            </li>
          ))}
        </ol>
        <p className="small-note">
          Citations vérifiées dans le PDF de cette page. Les numéros de page changent d&apos;une édition à l&apos;autre, pas
          les chapitres.
        </p>
        {guide.article && (
          <p style={{ marginTop: 16 }}>
            <Link href={`/blog/${guide.article.slug}`} className="btn btn-outline">
              {guide.article.label}
            </Link>
          </p>
        )}
      </section>
    </>
  );
}
