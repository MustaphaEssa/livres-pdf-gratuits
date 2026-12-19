import { SITE_URL, SITE_NAME } from "@/lib/site";
import { DEFAULT_LOCALE, LOCALES, localizePath, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { brandName } from "@/i18n/format";

// Noms de la marque dans les 12 langues (« Free PDF Books », « Libros PDF Gratis »…) :
// déclarés comme noms alternatifs pour que Google les rattache au même site.
const BRAND_ALTERNATES = [
  ...new Set([
    "Livres PDF Gratuits",
    "livrespdfgratuits.com",
    ...LOCALES.map((l) => brandName(getMessages(l))),
  ]),
].filter((n) => n !== SITE_NAME);

const abs = (locale: Locale, url: string) => (url.startsWith("http") ? url : `${SITE_URL}${localizePath(locale, url)}`);

/** JSON sûr dans une balise <script> : « < » échappé, un titre ne peut pas la refermer. */
export function jsonLdString(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * Rend un ou plusieurs blocs JSON-LD (schema.org) dans la page.
 * Passez un objet unique ou un tableau d'objets.
 */
export default function JsonLd({ data }: { data: object | object[] }) {
  const items = Array.isArray(data) ? data : [data];
  return (
    <>
      {items.map((item, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(item) }}
        />
      ))}
    </>
  );
}

/* ---------- Constructeurs réutilisables ---------- */

type Crumb = { name: string; url: string };

/** Fil d'Ariane structuré. `url` peut être relatif (préfixé par SITE_URL). */
export function breadcrumbLd(crumbs: Crumb[], locale: Locale = DEFAULT_LOCALE) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: abs(locale, c.url),
    })),
  };
}

type ListBook = { slug: string; title: string };

/** Liste ordonnée de livres (ItemList) pointant vers leurs fiches. */
export function itemListLd(books: ListBook[], name?: string, locale: Locale = DEFAULT_LOCALE) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    ...(name ? { name } : {}),
    numberOfItems: books.length,
    itemListElement: books.map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: abs(locale, `/livre/${b.slug}`),
      name: b.title,
    })),
  };
}

/** Schéma du site + boîte de recherche sitelinks (SearchAction). */
export function websiteLd(locale: Locale = DEFAULT_LOCALE) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: BRAND_ALTERNATES,
    url: abs(locale, "/"),
    inLanguage: locale,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${abs(locale, "/catalogue")}?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

/** Schéma de l'organisation éditrice. */
export function organizationLd(sameAs: string[] = []) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    alternateName: BRAND_ALTERNATES,
    url: SITE_URL,
    logo: `${SITE_URL}/og-image.png`,
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/** Liens principaux du site (aide Google à choisir les liens annexes / sitelinks). */
export function siteNavigationLd(links: { name: string; url: string }[], locale: Locale = DEFAULT_LOCALE) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: links.map((l, i) => ({
      "@type": "SiteNavigationElement",
      position: i + 1,
      name: l.name,
      url: abs(locale, l.url),
    })),
  };
}
