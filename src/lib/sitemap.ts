import prisma from "@/lib/db";
import { SUBMIT_INDEXED } from "@/i18n/submit";
import { EDITORIAL_POLICY_LOCALES, EDITORIAL_POLICY_PATH } from "@/i18n/editorial-policy-nav";
import { SITE_URL } from "@/lib/site";
import { STUDY_PATHS } from "@/content/study-paths";
import { studyLocales } from "@/content/study-translations";
import { authorIndexLocales, BLOG_LOCALES, INDEXED_LOCALES } from "@/i18n/seo";
import { bioLocales } from "@/lib/author-bios";
import { isLowValueBook } from "@/lib/book-quality";
import { presentedLocales } from "@/lib/book-description";
import { DEFAULT_LOCALE, LOCALES, X_DEFAULT_LOCALE, isLocale, localizePath, type Locale } from "@/i18n/config";

// Sitemaps XML écrits à la main (plutôt que app/sitemap.ts) pour :
//  - un index /sitemap.xml → /sitemaps/{langue}-{n}.xml ;
//  - lister CHAQUE version linguistique comme <url> à part entière, avec le jeu
//    complet de <xhtml:link hreflang> (exigence de Google pour les alternates) ;
//  - découper automatiquement au-delà de CHUNK URLs (limite Google : 50 000).

export const CHUNK = 40_000;

type Freq = "daily" | "weekly" | "monthly" | "yearly";
interface Entry {
  path: string;
  lastmod?: Date;
  freq: Freq;
  priority: number;
  /** false : page en français uniquement (blog, pages légales) */
  i18n: boolean;
  /** Langues où la page est indexée (fiches livre : FR + EN + langue du livre). Défaut : toutes. */
  locales?: readonly Locale[];
  /** Images de la page (sitemap images Google) : chemins ou URLs, titre facultatif */
  images?: { url: string; title?: string }[];
}

let cache: { at: number; entries: Entry[] } | null = null;
const TTL = 60 * 60 * 1000;

/** Toutes les pages indexables (chemins internes, non localisés). */
export async function sitemapEntries(): Promise<Entry[]> {
  if (cache && Date.now() - cache.at < TTL) return cache.entries;
  // Pages listes : lastmod = dernier livre modifié (rempli plus bas). Une date « maintenant »
  // à chaque génération est ignorée par Google et n'apprend rien.
  const home: Entry = { path: "/", freq: "daily", priority: 1, i18n: true };
  const catalogue: Entry = { path: "/catalogue", freq: "daily", priority: 0.9, i18n: true };
  const audio: Entry = { path: "/livres-audio", freq: "daily", priority: 0.8, i18n: true };
  const entries: Entry[] = [
    home,
    catalogue,
    audio,
    { path: "/auteurs", freq: "weekly", priority: 0.8, i18n: true },
    { path: "/collections", freq: "weekly", priority: 0.7, i18n: true },
    // Programmes par pays et leurs parcours de révision : page traduite dans toutes les langues
    { path: "/preparer", freq: "weekly", priority: 0.7, i18n: true },
    { path: "/blog", freq: "weekly", priority: 0.6, i18n: true, locales: BLOG_LOCALES },
    { path: "/submit-book", freq: "monthly", priority: 0.5, i18n: true, locales: SUBMIT_INDEXED },
    { path: "/a-propos", freq: "yearly", priority: 0.4, i18n: true },
    { path: EDITORIAL_POLICY_PATH, freq: "yearly", priority: 0.3, i18n: true, locales: EDITORIAL_POLICY_LOCALES },
    { path: "/contact", freq: "yearly", priority: 0.3, i18n: true },
    ...["/confidentialite", "/mentions-legales", "/conditions", "/dmca"].map(
      (path): Entry => ({ path, freq: "yearly", priority: 0.2, i18n: false })
    ),
  ];
  try {
    const [books, categories, authors, posts, collections] = await Promise.all([
      prisma.book.findMany({
        where: { isPublished: true },
        select: {
          slug: true,
          updatedAt: true,
          language: true,
          title: true,
          fullTitle: true,
          description: true,
          descriptionSource: true,
          license: true,
          popularity: true,
          popularityData: true,
          downloadCount: true,
          authorSlug: true,
          mediaType: true,
          coverImage: true,
        },
        orderBy: { createdAt: "asc" },
      }),
      prisma.category.findMany({
        where: { type: "BOOK", books: { some: { book: { isPublished: true } } } },
        select: { slug: true },
      }),
      prisma.book.groupBy({
        by: ["authorSlug"],
        where: { isPublished: true, authorSlug: { not: null } },
        _max: { updatedAt: true },
      }),
      prisma.post.findMany({ where: { isPublished: true }, select: { slug: true, updatedAt: true, language: true, title: true, coverImage: true } }),
      prisma.collection.findMany({ where: { isPublished: true }, select: { slug: true, updatedAt: true, title: true, coverImage: true } }),
    ]);
    const bios = new Map(
      (await prisma.author.findMany({ select: { slug: true, name: true, image: true, bio: true, bioI18n: true } })).map((a) => [a.slug, a])
    );
    const byAuthor = new Map<string, typeof books>();
    for (const b of books) {
      if (!b.authorSlug) continue;
      const list = byAuthor.get(b.authorSlug);
      if (list) list.push(b);
      else byAuthor.set(b.authorSlug, [b]);
    }
    let lastBook: Date | undefined;
    let lastAudio: Date | undefined;
    for (const b of books) {
      if (!lastBook || b.updatedAt > lastBook) lastBook = b.updatedAt;
      if (b.mediaType === "AUDIO" && (!lastAudio || b.updatedAt > lastAudio)) lastAudio = b.updatedAt;
    }
    home.lastmod = catalogue.lastmod = lastBook;
    audio.lastmod = lastAudio ?? lastBook;
    for (const c of categories) entries.push({ path: `/categorie/${c.slug}`, freq: "weekly", priority: 0.7, i18n: true });
    for (const c of collections)
      entries.push({
        path: `/collections/${c.slug}`,
        lastmod: c.updatedAt,
        freq: "weekly",
        priority: 0.6,
        i18n: true,
        images: c.coverImage ? [{ url: c.coverImage, title: c.title }] : undefined,
      });
    for (const a of authors) {
      if (!a.authorSlug) continue;
      const locales = authorIndexLocales(
        bioLocales(bios.get(a.authorSlug) ?? { bio: null }),
        byAuthor.get(a.authorSlug) ?? []
      );
      if (!locales.length) continue;
      entries.push({
        path: `/auteur/${a.authorSlug}`,
        lastmod: a._max.updatedAt ?? undefined,
        freq: "weekly",
        priority: 0.6,
        i18n: true,
        images: bios.get(a.authorSlug)?.image
          ? [{ url: bios.get(a.authorSlug)!.image!, title: bios.get(a.authorSlug)!.name }]
          : undefined,
        locales,
      });
    }
    for (const b of books) {
      // Même règle que le noindex de la fiche
      const locales = isLowValueBook(b) ? [] : presentedLocales({ ...b, title: b.fullTitle ?? b.title });
      if (!locales.length) continue;
      entries.push({
        path: `/livre/${b.slug}`,
        lastmod: b.updatedAt,
        freq: "monthly",
        priority: 0.8,
        i18n: true,
        locales,
        images: b.coverImage ? [{ url: b.coverImage, title: b.title }] : undefined,
      });
    }
    // Parcours de révision : dans leur langue et celles où ils sont traduits, tant que leur livre est publié
    for (const [slug, p] of Object.entries(STUDY_PATHS)) {
      if (!books.some((b) => b.slug === p.bookSlug)) continue;
      const page = { path: `/preparer/${slug}`, lastmod: new Date(p.checked), freq: "monthly" as const, priority: 0.7 };
      entries.push(p.lang ? { ...page, i18n: true, locales: INDEXED_LOCALES.filter((l) => studyLocales(slug, p).some((x) => x === l)) } : { ...page, i18n: false });
    }
    for (const p of posts) {
      // Article dans une seule langue : FR → sitemap fr (sans hreflang) ; autre → sitemap de sa langue
      const lang = isLocale(p.language) ? p.language : DEFAULT_LOCALE;
      const images = p.coverImage ? [{ url: p.coverImage, title: p.title }] : undefined;
      entries.push(
        lang === DEFAULT_LOCALE
          ? { path: `/blog/${p.slug}`, lastmod: p.updatedAt, freq: "monthly", priority: 0.5, i18n: false, images }
          : { path: `/blog/${p.slug}`, lastmod: p.updatedAt, freq: "monthly", priority: 0.5, i18n: true, locales: [lang], images }
      );
    }
  } catch (e) {
    console.error("sitemap: échec de récupération des données dynamiques", e);
    return entries; // pas de cache : on réessaiera au prochain appel
  }
  cache = { at: Date.now(), entries };
  return entries;
}

/** Entrées présentes dans le sitemap d'une langue. */
async function localeEntries(locale: Locale): Promise<Entry[]> {
  const all = await sitemapEntries();
  return all.filter(
    (e) => (locale === DEFAULT_LOCALE || e.i18n) && (e.locales ?? INDEXED_LOCALES).includes(locale)
  );
}

/** Liste des fichiers du sitemap : « fr-0.xml », « en-0.xml »… */
export async function sitemapFiles(): Promise<string[]> {
  const files: string[] = [];
  for (const l of LOCALES) {
    const count = (await localeEntries(l)).length;
    if (count === 0) continue; // langue non indexée (aucun livre dans cette langue)
    const chunks = Math.max(1, Math.ceil(count / CHUNK));
    for (let i = 0; i < chunks; i++) files.push(`${l}-${i}.xml`);
  }
  return files;
}

const XML_ESC: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => XML_ESC[c]);

function abs(path: string): string {
  if (path === "/") return SITE_URL;
  let p = path;
  try {
    p = encodeURI(decodeURI(path));
  } catch {
    p = encodeURI(path);
  }
  return `${SITE_URL}${p}`;
}

function imageAbs(url: string): string {
  if (url.startsWith("http")) return url;
  return abs(url.startsWith("/") ? url : `/${url}`);
}

/** XML d'un fichier « {langue}-{n}.xml », ou null s'il n'existe pas. */
export async function sitemapXml(file: string): Promise<string | null> {
  const m = file.match(/^([a-z]{2})-(\d+)\.xml$/);
  if (!m || !isLocale(m[1])) return null;
  const locale = m[1];
  const index = Number(m[2]);
  const entries = (await localeEntries(locale)).slice(index * CHUNK, (index + 1) * CHUNK);
  if (!entries.length && (index > 0 || !INDEXED_LOCALES.includes(locale))) return null; // langue non indexée → 404

  const urls = entries.map((e) => {
    const lines = [`<loc>${esc(abs(localizePath(locale, e.path)))}</loc>`];
    const alts = e.locales ?? INDEXED_LOCALES;
    // Une seule version linguistique : pas de hreflang
    if (e.i18n && alts.length > 1) {
      for (const l of alts)
        lines.push(`<xhtml:link rel="alternate" hreflang="${l}" href="${esc(abs(localizePath(l, e.path)))}"/>`);
      if (alts.includes(X_DEFAULT_LOCALE))
        lines.push(
          `<xhtml:link rel="alternate" hreflang="x-default" href="${esc(abs(localizePath(X_DEFAULT_LOCALE, e.path)))}"/>`
        );
    }
    for (const img of e.images ?? [])
      lines.push(
        `<image:image><image:loc>${esc(imageAbs(img.url))}</image:loc>${img.title ? `<image:title>${esc(img.title)}</image:title>` : ""}</image:image>`
      );
    if (e.lastmod) lines.push(`<lastmod>${e.lastmod.toISOString()}</lastmod>`);
    lines.push(`<changefreq>${e.freq}</changefreq>`, `<priority>${e.priority.toFixed(1)}</priority>`);
    return `<url>${lines.join("")}</url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join("\n")}\n</urlset>\n`;
}

/** Index des sitemaps (/sitemap.xml). */
export async function sitemapIndexXml(): Promise<string> {
  const [files, all] = await Promise.all([sitemapFiles(), sitemapEntries()]);
  const last = all.reduce<Date | undefined>((m, e) => (e.lastmod && (!m || e.lastmod > m) ? e.lastmod : m), undefined);
  const items = files.map(
    (f) => `<sitemap><loc>${SITE_URL}/sitemaps/${f}</loc>${last ? `<lastmod>${last.toISOString()}</lastmod>` : ""}</sitemap>`
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.join("\n")}\n</sitemapindex>\n`;
}

export const XML_HEADERS = {
  "Content-Type": "application/xml; charset=utf-8",
  "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
};
