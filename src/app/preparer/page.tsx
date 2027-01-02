import DesignShell from "@/components/design/shell";
import FrenchOnlyNotice from "@/components/design/french-only";
import ProgrammesFilter from "@/components/design/programmes-filter";
import JsonLd, { breadcrumbLd } from "@/components/seo/json-ld";
import { STUDY_HOME_UI } from "@/content/study-home-i18n";
import { STUDY_PATHS } from "@/content/study-paths";
import { studyLocale } from "@/content/study-translations";
import { STUDY_PROGRAMMES, type ProgrammeWork } from "@/content/study-programmes";
import {
  IN_LANGUAGE,
  PROGRAMMES_UI,
  isProgrammesLocale,
  localizedProgrammes,
  punctuation,
  type ProgrammesLocale,
} from "@/content/study-programmes-i18n";
import { localizePath } from "@/i18n/config";
import { frenchOnlyAlternates, i18nAlternates, localeRobots } from "@/i18n/seo";
import { getServerI18n } from "@/i18n/server";
import Link from "@/i18n/navigation";
import { getBookBySlug } from "@/lib/books";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./study.css";

// La liste « Afrique de l'Ouest » vaut pour cinq pays (Nigeria, Ghana, Sierra Leone, Gambie, Liberia)
const COUNTRIES = new Set(STUDY_PROGRAMMES.map((p) => p.country)).size + 4;

/** Langue de la page : celle du site si elle est traduite, sinon le français. */
const pageLocale = (locale: string): ProgrammesLocale => (isProgrammesLocale(locale) ? locale : "fr");

export async function generateMetadata() {
  const { locale } = await getServerI18n();
  const lang = pageLocale(locale);
  const title = PROGRAMMES_UI[lang].metaTitle(COUNTRIES);
  const description = PROGRAMMES_UI[lang].metaDescription(COUNTRIES);
  return {
    title: { absolute: title },
    description,
    alternates: lang === locale ? i18nAlternates(lang, "/preparer") : frenchOnlyAlternates("/preparer"),
    openGraph: { title, description, url: `${SITE_URL}${localizePath(lang, "/preparer")}` },
    ...(lang === locale ? localeRobots(lang) : { robots: { index: false, follow: true } }),
  };
}

type WorkLink = { kind: "path" | "book"; href: string; lang: string } | null;

/** Parcours en ligne si son livre est publié avec son PDF, sinon fiche du livre si elle existe. */
async function workLink(w: ProgrammeWork, locale: string): Promise<WorkLink> {
  if (w.protectedWork) return null;
  const path = w.path && Object.hasOwn(STUDY_PATHS, w.path) ? STUDY_PATHS[w.path] : null;
  if (path) {
    const book = await getBookBySlug(path.bookSlug);
    if (book?.pdfUrl) return { kind: "path", href: `/preparer/${w.path}`, lang: studyLocale(w.path!, path, locale) };
  }
  if (w.bookSlug) {
    const book = await getBookBySlug(w.bookSlug);
    if (book) return { kind: "book", href: `/livre/${book.slug}`, lang: book.language };
  }
  return null;
}

export default async function ProgrammesPage() {
  const { t, locale } = await getServerI18n();
  const lang = pageLocale(locale);
  const ui = PROGRAMMES_UI[lang];
  const home = STUDY_HOME_UI[lang];
  const { stop, comma } = punctuation(lang);
  const inLanguage = (code: string) => (lang === "fr" ? undefined : IN_LANGUAGE[lang][code]);
  const programmes = await Promise.all(
    localizedProgrammes(lang).map(async (p) => ({
      ...p,
      works: await Promise.all(p.works.map(async (w) => ({ ...w, link: await workLink(w, locale) }))),
    })),
  );
  // Une œuvre peut figurer dans plusieurs programmes : chaque parcours ne compte qu'une fois.
  const ready = new Set(
    programmes.flatMap((p) => p.works).flatMap((w) => (w.link?.kind === "path" ? [w.link.href] : [])),
  ).size;
  const url = localizePath(lang, "/preparer");

  return (
    <DesignShell>
      <JsonLd
        data={[
          breadcrumbLd(
            [
              { name: t.nav.home, url: localizePath(lang, "/") },
              { name: ui.crumb, url },
            ],
            lang,
          ),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: ui.metaTitle(COUNTRIES),
            description: ui.metaDescription(COUNTRIES),
            url: `${SITE_URL}${url}`,
            inLanguage: lang,
            isAccessibleForFree: true,
            publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          },
        ]}
      />
      <div className="wrap programmes" lang={lang}>
        <nav className="breadcrumb" aria-label={t.common.breadcrumb}>
          <Link href="/">{t.nav.home}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{ui.crumb}</span>
        </nav>
        {lang === "fr" && <FrenchOnlyNotice />}
        <header className="programmes-head">
          <div className="eyebrow">{ui.eyebrow}</div>
          <h1>{ui.h1}</h1>
          <p>{ui.lead}</p>
          <p className="programmes-count">{ui.count(ready)}</p>
        </header>

        <ProgrammesFilter
          countries={[...new Set(programmes.map((p) => p.country))].sort(new Intl.Collator(lang).compare)}
          labels={{ country: home.countries, programmes: ui.toc, all: home.stages.all, live: home.live }}
          programmes={programmes.map((p) => ({
            id: p.id,
            country: p.country,
            title: p.title,
            works: p.works.length,
            section: (
              <section id={p.id} className="programme" aria-labelledby={`${p.id}-title`}>
                <div className="programme-head">
                  <div className="eyebrow">
                    <span aria-hidden="true">{p.flag}</span> {p.country}
                  </div>
                  <h2 id={`${p.id}-title`}>{p.title}</h2>
                  <p className="programme-level">{p.level}</p>
                  <p>{p.intro}</p>
                  {p.source && (
                    <p className="programme-source">
                      {ui.source} <a href={p.source.url}>{p.source.label}</a>
                      {stop}
                    </p>
                  )}
                </div>
                <ul className="programme-works">
                  {p.works.map((w) => (
                    <li key={w.title} className={w.link?.kind === "path" ? "is-ready" : ""}>
                      <span className="programme-work-text">
                        <strong>{w.title}</strong>
                        <span>{w.author}</span>
                        {(w.note || (w.link && inLanguage(w.link.lang))) && (
                          <small>{[w.note, w.link && inLanguage(w.link.lang)].filter(Boolean).join(comma)}</small>
                        )}
                      </span>
                      {w.link?.kind === "path" ? (
                        <Link href={w.link.href} className="btn btn-gold">
                          {ui.study}
                        </Link>
                      ) : w.link?.kind === "book" ? (
                        <span className="programme-work-actions">
                          <Link href={w.link.href} className="btn btn-outline">
                            {ui.read}
                          </Link>
                          <small>{ui.soon}</small>
                        </span>
                      ) : (
                        <small className="programme-work-status">{w.protectedWork ? ui.protectedWork : ui.soon}</small>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ),
          }))}
        />

        <p className="study-source">
          {ui.outro} <Link href="/contact">{ui.outroLink}</Link>
          {stop}
        </p>
      </div>
    </DesignShell>
  );
}
