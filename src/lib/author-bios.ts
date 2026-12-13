// Fiches auteur depuis Wikipédia : bios dans la langue de la page et portrait.
//
// Le français reste dans Author.bio ; les autres langues sont dans Author.bioI18n,
// remplies depuis l'article Wikipédia de chaque langue (même personne, retrouvée
// via les liens interlangues de l'article FR — ou EN si pas d'article FR).
// Un article n'est retenu que s'il parle bien de l'auteur (cf. author-match.ts).
import type { Locale } from "@/i18n/config";
import { authorNameVariants, matchesAuthor } from "./author-match";

const UA = "livrespdfgratuits.com (contact@livrespdfgratuits.com)";
const TARGETS = ["en", "es", "ar", "de", "it", "pt", "nl", "ru", "tr", "zh", "ja"] as const;
const MAX = 1200;

export type BioI18n = Partial<Record<Locale, string>>;

/** Bio à afficher pour une langue (null si aucune bio dans cette langue). */
export function localizedBio(
  locale: Locale,
  a: { bio: string | null; bioI18n?: unknown }
): string | null {
  if (locale === "fr") return a.bio;
  const map = (a.bioI18n && typeof a.bioI18n === "object" ? a.bioI18n : {}) as BioI18n;
  return map[locale] || null;
}

/** Langues dans lesquelles l'auteur a une bio. */
export function bioLocales(a: { bio: string | null; bioI18n?: unknown }): string[] {
  const map = (a.bioI18n && typeof a.bioI18n === "object" ? a.bioI18n : {}) as BioI18n;
  const out = Object.entries(map)
    .filter(([, v]) => !!v)
    .map(([k]) => k);
  if (a.bio) out.push("fr");
  return out;
}

type WikiPage = {
  title?: string;
  index?: number;
  extract?: string;
  thumbnail?: { source?: string };
  pageprops?: Record<string, unknown>;
  langlinks?: { lang: string; title: string }[];
};
type WikiResp = { query?: { pages?: WikiPage[] } };

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Appel à l'API Wikipédia. Réessaie sur 429/5xx (limitation de débit) ;
 * lève une erreur si Wikipédia ne répond pas, pour ne pas confondre
 * « aucun article » et « requête refusée ».
 */
async function api(lang: string, params: Record<string, string>): Promise<WikiResp> {
  const qs = new URLSearchParams({ action: "query", format: "json", formatversion: "2", redirects: "1", ...params });
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const res = await fetch(`https://${lang}.wikipedia.org/w/api.php?${qs}`, {
        headers: { "User-Agent": UA },
        signal: AbortSignal.timeout(20000),
      });
      if (res.ok) return (await res.json()) as WikiResp;
      if (res.status !== 429 && res.status < 500) throw new Error(`Wikipédia ${lang} : HTTP ${res.status}`);
    } catch (e) {
      if (e instanceof Error && e.message.startsWith("Wikipédia")) throw e;
    }
    await sleep(3000 * 2 ** attempt);
  }
  throw new Error(`Wikipédia ${lang} : pas de réponse (limitation de débit ?)`);
}

function clean(extract: string | undefined): string | null {
  const t = (extract ?? "").replace(/\s+\n/g, "\n").trim();
  if (t.length < 40) return null;
  return t.length > MAX ? t.slice(0, MAX).replace(/\s+\S*$/, "") + "…" : t;
}

export interface AuthorPage {
  lang: "fr" | "en";
  title: string;
  extract: string;
  image: string | null;
}

/** Premier article de la recherche qui parle bien de l'auteur, ou null. */
async function findAuthorPage(lang: "fr" | "en", name: string, birthYear: number | null): Promise<AuthorPage | null> {
  for (const query of authorNameVariants(name)) {
    const d = await api(lang, {
      generator: "search",
      gsrsearch: query,
      gsrlimit: "5",
      prop: "extracts|pageimages|pageprops",
      exintro: "1",
      explaintext: "1",
      exlimit: "max",
      piprop: "thumbnail",
      pithumbsize: "500",
      pilimit: "max",
      ppprop: "disambiguation",
    });
    const pages = (d.query?.pages ?? []).sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
    for (const p of pages) {
      if (!p.title) continue;
      const candidate = {
        title: p.title,
        extract: p.extract,
        disambiguation: !!p.pageprops && "disambiguation" in p.pageprops,
      };
      if (matchesAuthor(name, birthYear, candidate))
        return { lang, title: p.title, extract: p.extract ?? "", image: p.thumbnail?.source ?? null };
    }
  }
  return null;
}

/** Bios hors FR : l'article source, puis ses équivalents par les liens interlangues. */
async function translationsOf(src: AuthorPage): Promise<BioI18n> {
  const d = await api(src.lang, { titles: src.title, prop: "langlinks", lllimit: "max" });
  const links: Record<string, string> = {};
  for (const l of d.query?.pages?.[0]?.langlinks ?? []) links[l.lang] = l.title;
  const out: BioI18n = {};
  for (const lang of TARGETS) {
    if (lang === src.lang) {
      const b = clean(src.extract);
      if (b) out[lang] = b;
      continue;
    }
    const title = links[lang];
    if (!title) continue;
    await sleep(400); // politesse envers l'API Wikipédia
    const page = await api(lang, { titles: title, prop: "extracts", exintro: "1", explaintext: "1" });
    const b = clean(page.query?.pages?.[0]?.extract);
    if (b) out[lang] = b;
  }
  return out;
}

export interface WikiAuthorProfile {
  /** Article retenu comme source (null : aucun article sûr). */
  source: AuthorPage | null;
  /** Bio française (jamais un texte d'une autre langue). */
  bio: string | null;
  imageUrl: string | null;
}

/** Article, bio française et portrait d'un auteur. Lève une erreur si Wikipédia ne répond pas. */
export async function fetchAuthorProfile(name: string, birthYear: number | null): Promise<WikiAuthorProfile> {
  const fr = await findAuthorPage("fr", name, birthYear);
  const en = fr?.image ? null : await findAuthorPage("en", name, birthYear);
  return {
    source: fr ?? en,
    bio: clean(fr?.extract),
    imageUrl: fr?.image ?? en?.image ?? null,
  };
}

/**
 * Bios Wikipédia de l'auteur dans les 11 langues hors FR (celles qui existent).
 * Renvoie {} si aucun article sûr. `source` évite de refaire la recherche.
 */
export async function fetchBioTranslations(
  name: string,
  birthYear: number | null = null,
  source?: AuthorPage
): Promise<BioI18n> {
  const src =
    source ?? (await findAuthorPage("fr", name, birthYear)) ?? (await findAuthorPage("en", name, birthYear));
  return src ? translationsOf(src) : {};
}
