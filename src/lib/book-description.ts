// Descriptions des fiches livre.
//
// Beaucoup de livres importés d'Internet Archive ont pour « description » des
// notes techniques sans intérêt pour le lecteur ni pour Google :
//   « Book digitized by Google and uploaded by ARLIMA (http://www.arlima.net) »
//   « Bound by Creuzevault. Original paper wrappers bound in. … »
// On les écarte et on génère à la place une description propre, dans la langue
// de la page, à partir des métadonnées (titre, auteur, genre, langue, année, formats).

import { DUPLICATE_BOOKS } from "@/lib/duplicate-books";
import type { Locale } from "@/i18n/config";
import { fmt, formatNumber, intlLocale } from "@/i18n/format";
import { clip, mainTitle } from "@/lib/seo";
import type { SeoMessages } from "@/i18n/seo-messages";
import { formatAuthorName } from "@/lib/utils";
import { detectLanguage } from "@/lib/text-language";
import { BOOK_TRANSLATIONS } from "@/i18n/book-translations";
import { bookIndexLocales } from "@/i18n/seo";

// « victor hugo » → « Victor Hugo » (noms saisis tout en minuscules à l'import)
function displayAuthor(raw: string): string {
  const name = formatAuthorName(raw);
  if (name !== name.toLocaleLowerCase()) return name;
  return name
    .replace(/(^|[\s\-'])(\p{L})/gu, (_, sep: string, c: string) => sep + c.toLocaleUpperCase())
    // particules en minuscules sauf en tête : « Jean de La Fontaine », « Ludwig van Beethoven »
    .replace(/(?<=\s)(De|Du|Des|Da|Di|Van|Von|Der|Den)(?=\s)/g, (p) => p.toLowerCase());
}

// Phrase modèle autrefois enregistrée à l'import, en français quelle que soit la langue
// du livre : elle ne compte pas comme une description (autoDescription fait mieux, dans
// la langue de la page).
const GENERATED = /^«[\s\S]*»\s+est un ouvrage de [\s\S]*Ce livre du domaine public/;

const JUNK = [
  GENERATED,
  /digiti[sz]ed\s+by/i,
  /uploaded\s+by/i,
  /scanned\s+(by|in|from)/i,
  /google\s+books?/i,
  /internet\s+archive/i,
  /digiti[sz]ation\s+(program|project)/i, // « From the Brittle Books digitization program… »
  /brittle\s+books/i,
  /archive\.org/i,
  /\barlima\b/i,
  /^\s*bound\s+by/i,
  /^\s*(relié\s+avec|extrait\s+d[eu]\s*:)/i,
  /original\s+(paper\s+)?wrappers/i,
  /errata\s+slip/i,
  /\bt\.\s?p\./i, // « t.p. » (title page) : notice bibliographique
  /^\s*(on spine|half[- ]title|at head of title|bibliographical footnotes|fictitious imprint)/i,
  /frontispiece|leaves\s+of\s+plates|microform|microfilm/i,
  /includes\s+(bibliographical|index)/i,
  /\b\d+\s?cm\b/i,
  /^\s*https?:\/\/\S+\s*$/i,
  /^\s*\[?\d{3,4}\]?\s*$/,
];

/** Vrai si la description est un vrai texte de présentation (pas une note technique). */
export function isUsefulDescription(desc: string | null | undefined): desc is string {
  const d = (desc ?? "").trim();
  if (d.length < 60) return false;
  return !JUNK.some((re) => re.test(d));
}

interface StoredDescription {
  slug?: string;
  description?: string | null;
  descriptionSource?: string | null;
  language?: string | null;
}

/**
 * Langue d'une description enregistrée : celle de l'article Wikipédia cité, celle du
 * livre pour nos textes éditoriaux, sinon d'après le texte (à défaut celle du livre).
 */
function descriptionLanguage(text: string, book: StoredDescription): string | null {
  const source = book.descriptionSource ?? "";
  const wiki = source.match(/^https?:\/\/([a-z]{2})\.(?:m\.)?wikipedia\.org\//)?.[1];
  if (wiki) return wiki;
  if (source.startsWith("editorial")) return book.language ?? null;
  return detectLanguage(text) ?? book.language ?? null;
}

/**
 * Description enregistrée à afficher sur une page : seulement si c'est un vrai texte
 * ET dans la langue de la page ; sinon null (la page utilise autoDescription).
 */
export function pageDescription(locale: Locale, book: StoredDescription): string | null {
  const translated = book.slug && BOOK_TRANSLATIONS[book.slug]?.[locale];
  if (translated) return translated;
  const text = book.description;
  return isUsefulDescription(text) && descriptionLanguage(text, book) === locale ? text : null;
}

/** Coupe proprement un texte à ~max caractères (meta description). */
export function truncateText(s: string, max = 158): string {
  const clean = s.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).replace(/[\s,;:.\-–]+\S*$/, "")}…`;
}

/** Nom d'une langue dans la langue de la page (« français », « English »…). */
function languageNameIn(locale: Locale, code: string | null | undefined): string | null {
  if (!code) return null;
  try {
    return new Intl.DisplayNames([intlLocale(locale)], { type: "language" }).of(code) ?? null;
  } catch {
    return null;
  }
}

interface DescBook {
  title: string;
  author: string;
  language?: string | null;
  publishedYear?: number | null;
  pageCount?: number | null;
  pdfUrl?: string | null;
  epubUrl?: string | null;
  hasAudio?: boolean;
}

interface DescMessages {
  book: { autoDesc: string; genre: string; language: string; publication: string; pages: string };
  common: { audio: string };
}

/**
 * Description générée : « « Titre » de Auteur. Livre du domaine public… (PDF, EPUB). »
 * suivie des détails « Genre : … · Langue : … · Publication : … ».
 */
export function autoDescription(
  t: DescMessages,
  locale: Locale,
  book: DescBook,
  genre?: string | null
): string {
  const formats = [book.pdfUrl && "PDF", book.epubUrl && "EPUB", book.hasAudio && t.common.audio]
    .filter(Boolean)
    .join(", ") || "PDF";
  const intro = fmt(t.book.autoDesc, { title: book.title, author: displayAuthor(book.author), formats });
  const sep = locale === "fr" ? " : " : ": ";
  const lang = languageNameIn(locale, book.language);
  const details = [
    genre && `${t.book.genre}${sep}${genre}`,
    lang && `${t.book.language}${sep}${lang}`,
    book.publishedYear && `${t.book.publication}${sep}${book.publishedYear}`,
    book.pageCount && book.pageCount > 0 && `${t.book.pages}${sep}${book.pageCount}`,
  ].filter(Boolean);
  return details.length ? `${intro} ${details.join(" · ")}.` : intro;
}

// « Volume 08 », « tome III », « Dritter Band », « deuxième partie », « 2 de 2 »…
const VOLUME =
  /(?:^|[^\p{L}])(?:vol(?:ume|umen)?|tom[eo]|band|teil|b(?:oo)?k|parts?|partie|parte|deel|livre|libro)\.?\s*(?:\d+|[ivxlc]+)(?=$|[^\p{L}\d])|\d+\s*(?:\(?of|de|di|van|von|sur|\/)\s*\d+|(?:premi|deuxi|secon|troisi|quatri|cinqui|first|third|fourth|erste|zweite|dritte|vierte|primer|segund|tercer|prim|terz|eerste|tweede|derde)\p{L}*\s+(?:vol|tom|band|teil|part|deel|livre|série|serie)/iu;

/**
 * Vrai si le titre désigne un tome : les présentations reprises d'ailleurs décrivent l'œuvre
 * entière et sont alors identiques d'un tome à l'autre (meta descriptions en double).
 */
export function isVolumeTitle(title: string): boolean {
  return VOLUME.test(title);
}

/** Extrait Wikipédia plus court : une phrase de définition, pas une présentation. */
const MIN_EXTERNAL_TEXT = 250;

interface IndexableBook extends StoredDescription {
  slug: string;
  title: string;
  license?: string | null;
}

/**
 * Langues, parmi celles où la fiche peut être indexée (bookIndexLocales), où elle a un vrai
 * texte de présentation propre au livre. Liste vide : noindex et hors sitemap ; la fiche reste
 * accessible aux visiteurs. Refus AdSense du 30/12/2026 (« contenu à faible valeur
 * informative ») : 9 fiches sur 10 n'avaient que la phrase d'autoDescription.
 *
 * Comptent : nos présentations (editorial, BOOK_TRANSLATIONS), celle d'un auteur qui a soumis
 * son livre, un extrait Wikipédia assez long (sauf tomes : même texte d'un tome à l'autre).
 * Ne comptent pas : les textes sans source, presque tous des notices de bibliothèque
 * (« Signatures: v.1, a-h⁸… », « With: La fausse maîtresse… »).
 */
export function presentedLocales(book: IndexableBook): Locale[] {
  return bookIndexLocales(book.language, book.slug).filter((l) => {
    if (BOOK_TRANSLATIONS[book.slug]?.[l]) return true;
    if (book.license === "author") return (book.description ?? "").trim().length >= 60;
    const text = pageDescription(l, book);
    if (!text) return false;
    const source = book.descriptionSource ?? "";
    if (source.startsWith("editorial")) return true;
    // Même œuvre et même extrait Wikipédia qu'une autre fiche
    if (book.slug in DUPLICATE_BOOKS) return false;
    return source.startsWith("http") && text.length >= MIN_EXTERNAL_TEXT && !isVolumeTitle(book.title);
  });
}

/**
 * Meta description d'un livre sans présentation, propre à chaque fiche et jamais coupée :
 * « « Titre » par Auteur : Histoire, 1878, 308 pages, PDF et EPUB. <appel à l'action> »
 * Les détails les moins utiles sont retirés en premier si la place manque, puis le sous-titre
 * (sauf s'il porte le numéro de tome), puis l'appel à l'action.
 */
export function bookMetaDescription(
  locale: Locale,
  seo: SeoMessages,
  book: DescBook,
  opts: { author: string; genre?: string | null; cta: string; max?: number }
): string {
  const max = opts.max ?? 160;
  const author = displayAuthor(opts.author);
  const pages =
    book.pageCount && book.pageCount > 1 ? fmt(seo.bookMetaPages, { n: formatNumber(locale, book.pageCount) }) : null;
  const year = book.publishedYear ? String(book.publishedYear) : null;
  const formats = book.pdfUrl && book.epubUrl ? seo.bookMetaFormats : book.pdfUrl ? "PDF" : book.epubUrl ? "EPUB" : null;
  const sep = locale === "zh" || locale === "ja" ? "、" : locale === "ar" ? "، " : ", ";
  const facts = [[opts.genre, year, pages, formats], [year, pages, formats], [pages, formats], [pages ?? formats]]
    .map((f) => f.filter(Boolean).join(sep));
  const build = (title: string, f: string, cta = opts.cta) => {
    const s = f
      ? fmt(seo.bookMeta, { title, author, facts: f })
      : fmt(seo.bookMeta, { title, author, facts: "" }).replace(/\s*[:：]\s*(?=[.。]$)|（）/u, "");
    // « 308 стр.. » : pas de double point final
    return `${s.replace(/\.\.$/, ".")} ${cta}`.trim();
  };
  const full = book.title.replace(/\s+/g, " ").replace(/[\s;:,/]+$/, "").trim();
  const main = mainTitle(full);
  const titles = main.length >= 3 && main !== full && !isVolumeTitle(full) ? [full, main] : [full];
  for (const cta of [opts.cta, ""])
    for (const title of titles)
      for (const f of facts) {
        const s = build(title, f, cta);
        if (s.length <= max) return s;
      }
  const title = titles[titles.length - 1];
  const f = facts[facts.length - 1];
  return build(clip(title, Math.max(20, title.length - (build(title, f, "").length - max))), f, "");
}
