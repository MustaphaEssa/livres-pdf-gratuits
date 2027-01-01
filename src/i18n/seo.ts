import { BOOK_TRANSLATIONS } from "./book-translations";
import { LOCALES, DEFAULT_LOCALE, X_DEFAULT_LOCALE, localizePath, type Locale } from "./config";

/**
 * Langues indexées : celles dont le catalogue contient des livres. Les autres
 * (arabe, russe, turc, chinois, japonais) ont une interface traduite mais leurs pages
 * listent des livres d'autres langues : quasi-doublons → noindex, hors hreflang et
 * hors sitemap, tant qu'il n'y a pas de livres dans ces langues. Toujours accessibles
 * aux visiteurs. Ajouter une langue ici dès que son catalogue a des livres.
 */
export const INDEXED_LOCALES: readonly Locale[] = ["fr", "en", "es", "de", "it", "pt", "nl"];

/**
 * Langues qui ont des articles de blog. Les autres redirigent /xx/blog vers /en/blog
 * (sinon : articles anglais sous une interface traduite = quasi-doublon). Les liens
 * « Blog » de ces langues pointent directement vers /en/blog. Ajouter une langue ici
 * dès qu'elle a ses propres articles.
 */
export const BLOG_LOCALES: readonly Locale[] = ["fr", "en", "es", "de", "it", "pt", "nl"];

/** Langue du blog affiché pour une langue d'interface : la sienne si elle a des articles, sinon l'anglais. */
export function blogLocaleFor(locale: Locale): Locale {
  return BLOG_LOCALES.includes(locale) ? locale : X_DEFAULT_LOCALE;
}

/** robots noindex,follow pour une langue sans contenu propre. */
export function localeRobots(locale: Locale) {
  return INDEXED_LOCALES.includes(locale) ? {} : { robots: { index: false, follow: true } };
}

/**
 * Canonical + hreflang pour une page traduite dans toutes les langues indexées.
 * `path` est le chemin SANS préfixe (« /catalogue »).
 */
export function i18nAlternates(locale: Locale, path: string, locales: readonly Locale[] = INDEXED_LOCALES) {
  // Langue non indexée : pas de hreflang (la page n'y figurerait pas)
  if (!locales.includes(locale)) return { canonical: localizePath(locale, path) };
  // Une seule version indexée (fiche livre) : pas de hreflang, comme dans le sitemap
  if (locales.length < 2) return { canonical: localizePath(locale, path) };
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = localizePath(l, path);
  // Version proposée aux visiteurs dont la langue n'est pas couverte : l'anglais,
  // seulement s'il fait partie des versions indexées (jamais vers une page en noindex).
  if (locales.includes(X_DEFAULT_LOCALE)) languages["x-default"] = localizePath(X_DEFAULT_LOCALE, path);
  return { canonical: localizePath(locale, path), languages };
}

/** Page dont le contenu n'existe qu'en français (article de blog, pages légales) : canonical vers le FR. */
export function frenchOnlyAlternates(path: string) {
  return { canonical: localizePath(DEFAULT_LOCALE, path) };
}

/**
 * Langue (code à 2 lettres) d'une fiche : celle du livre si l'interface existe dans
 * cette langue, sinon l'anglais (version internationale, comme x-default).
 */
export function bookLocale(language: string | null | undefined): Locale {
  const l = (language ?? "").toLowerCase().slice(0, 2);
  return (LOCALES as readonly string[]).includes(l) ? (l as Locale) : X_DEFAULT_LOCALE;
}

/**
 * Langues dans lesquelles une fiche livre est indexée : la langue du livre (et celles de BOOK_TRANSLATIONS).
 * Les autres versions (un roman anglais sous l'interface française, un essai français
 * sous l'interface anglaise…) n'ont que l'interface et une description générée de traduite :
 * Google les regroupe avec la version d'origine et choisit lui-même la canonique
 * (Search Console : « Page en double : Google n'a pas choisi la même URL canonique que
 * l'utilisateur »). Elles restent accessibles aux visiteurs, mais en noindex, hors
 * hreflang et hors sitemap.
 */
export function bookIndexLocales(language: string | null | undefined, slug: string): Locale[] {
  const own = bookLocale(language);
  // Exception : langues où la fiche a une vraie présentation écrite à la main
  const translated = BOOK_TRANSLATIONS[slug] ?? {};
  return INDEXED_LOCALES.filter((l) => l === own || l in translated);
}

/**
 * Langues dans lesquelles une fiche auteur est indexée : celles où l'auteur a une bio
 * ET au moins un livre publié dans cette langue. Une page anglaise qui n'a que des livres
 * français répète la page française : noindex, mais toujours ouverte aux visiteurs.
 * Retour automatique : dès qu'un livre est publié dans la langue, la page redevient
 * indexable et revient dans le sitemap, sans rien changer ici.
 * Auteur sans page possible dans la langue de ses livres (Virgile en latin, bio manquante) :
 * une seule page est gardée, l'anglais, sinon le français, sinon la première bio.
 * `bioLocales` : langues ayant une bio ; `books` : ses livres publiés.
 */
export function authorIndexLocales(
  bioLocales: readonly string[],
  books: readonly { language: string; mediaType: string }[]
): Locale[] {
  // La page montre les PDF, et les livres audio seulement s'il n'y a aucun PDF (getBooksByAuthorSlug)
  const pdf = books.filter((b) => b.mediaType === "PDF");
  const written = new Set((pdf.length ? pdf : books).map((b) => b.language.toLowerCase().slice(0, 2)));
  const withBio = INDEXED_LOCALES.filter((l) => bioLocales.includes(l));
  const own = withBio.filter((l) => written.has(l));
  if (own.length || !withBio.length) return own;
  return [([X_DEFAULT_LOCALE, DEFAULT_LOCALE] as const).find((l) => withBio.includes(l)) ?? withBio[0]];
}
