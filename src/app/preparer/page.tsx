import DesignShell from "@/components/design/shell";
import FrenchOnlyNotice from "@/components/design/french-only";
import JsonLd, { breadcrumbLd } from "@/components/seo/json-ld";
import { STUDY_PATHS } from "@/content/study-paths";
import { STUDY_PROGRAMMES, type ProgrammeWork } from "@/content/study-programmes";
import { localizePath } from "@/i18n/config";
import { frenchOnlyAlternates } from "@/i18n/seo";
import { getServerI18n } from "@/i18n/server";
import Link from "@/i18n/navigation";
import { getBookBySlug } from "@/lib/books";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./study.css";

const TITLE = "Réviser les œuvres au programme : bac de français et programmes de 19 pays";
const DESCRIPTION =
  "Les œuvres au programme dans 19 pays, de la France au Maroc, du Québec au Brésil et à l'Afrique de l'Ouest, avec la source officielle quand elle existe et les livres libres de droits à lire gratuitement.";

export async function generateMetadata() {
  const { locale } = await getServerI18n();
  const url = localizePath("fr", "/preparer");
  return {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: frenchOnlyAlternates(url),
    openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${url}` },
    ...(locale === "fr" ? {} : { robots: { index: false, follow: true } }),
  };
}

type WorkLink = { kind: "path" | "book"; href: string } | null;

/** Parcours en ligne si son livre est publié avec son PDF, sinon fiche du livre si elle existe. */
async function workLink(w: ProgrammeWork): Promise<WorkLink> {
  if (w.protectedWork) return null;
  const path = w.path && Object.hasOwn(STUDY_PATHS, w.path) ? STUDY_PATHS[w.path] : null;
  if (path) {
    const book = await getBookBySlug(path.bookSlug);
    if (book?.pdfUrl) return { kind: "path", href: `/preparer/${w.path}` };
  }
  if (w.bookSlug) {
    const book = await getBookBySlug(w.bookSlug);
    if (book) return { kind: "book", href: `/livre/${book.slug}` };
  }
  return null;
}

export default async function ProgrammesPage() {
  const { t } = await getServerI18n();
  const programmes = await Promise.all(
    STUDY_PROGRAMMES.map(async (p) => ({
      ...p,
      works: await Promise.all(p.works.map(async (w) => ({ ...w, link: await workLink(w) }))),
    }))
  );
  // Une œuvre peut figurer dans plusieurs programmes : chaque parcours ne compte qu'une fois.
  const ready = new Set(
    programmes.flatMap((p) => p.works).flatMap((w) => (w.link?.kind === "path" ? [w.link.href] : []))
  ).size;
  const url = localizePath("fr", "/preparer");

  return (
    <DesignShell>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: t.nav.home, url: localizePath("fr", "/") },
            { name: "Préparer l'examen", url },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: TITLE,
            description: DESCRIPTION,
            url: `${SITE_URL}${url}`,
            inLanguage: "fr",
            isAccessibleForFree: true,
            publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          },
        ]}
      />
      <div className="wrap programmes" lang="fr">
        <nav className="breadcrumb" aria-label={t.common.breadcrumb}>
          <Link href="/">{t.nav.home}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Préparer l&apos;examen</span>
        </nav>
        <FrenchOnlyNotice />
        <header className="programmes-head">
          <div className="eyebrow">Révisions gratuites, sans inscription</div>
          <h1>Je prépare mon examen de littérature</h1>
          <p>
            Choisissez votre pays et votre niveau, puis l&apos;œuvre au programme. Pour chaque livre libre de droits, le
            parcours vous fait lire le texte en entier à votre rythme, vérifie que vous l&apos;avez compris et vous
            entraîne à l&apos;écrit comme à l&apos;oral. Chaque réponse du quiz et chaque citation renvoient à la page
            exacte du livre, que vous pouvez lire ici gratuitement.
          </p>
          <p className="programmes-count">
            {ready} parcours complets en ligne, d&apos;autres en préparation.
          </p>
        </header>

        <nav className="programmes-toc" aria-label="Programmes">
          {programmes.map((p) => (
            <a key={p.id} href={`#${p.id}`}>
              <span aria-hidden="true">{p.flag}</span> {p.country} : {p.title}
            </a>
          ))}
        </nav>

        {programmes.map((p) => (
          <section key={p.id} id={p.id} className="programme" aria-labelledby={`${p.id}-title`}>
            <div className="programme-head">
              <div className="eyebrow">
                <span aria-hidden="true">{p.flag}</span> {p.country}
              </div>
              <h2 id={`${p.id}-title`}>{p.title}</h2>
              <p className="programme-level">{p.level}</p>
              <p>{p.intro}</p>
              {p.source && (
                <p className="programme-source">
                  Source de la liste : <a href={p.source.url}>{p.source.label}</a>.
                </p>
              )}
            </div>
            <ul className="programme-works">
              {p.works.map((w) => (
                <li key={w.title} className={w.link?.kind === "path" ? "is-ready" : ""}>
                  <span className="programme-work-text">
                    <strong>{w.title}</strong>
                    <span>{w.author}</span>
                    {w.note && <small>{w.note}</small>}
                  </span>
                  {w.link?.kind === "path" ? (
                    <Link href={w.link.href} className="btn btn-gold">
                      Réviser ce livre
                    </Link>
                  ) : w.link?.kind === "book" ? (
                    <span className="programme-work-actions">
                      <Link href={w.link.href} className="btn btn-outline">
                        Lire le livre
                      </Link>
                      <small>Parcours bientôt</small>
                    </span>
                  ) : (
                    <small className="programme-work-status">
                      {w.protectedWork ? "Œuvre protégée : à lire dans votre édition" : "Parcours bientôt"}
                    </small>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}

        <p className="study-source">
          Les listes d&apos;œuvres changent d&apos;une année à l&apos;autre : vérifiez toujours celle de votre
          établissement. Une œuvre manque ou une liste a changé ? <Link href="/contact">Écrivez-nous</Link>.
        </p>
      </div>
    </DesignShell>
  );
}
