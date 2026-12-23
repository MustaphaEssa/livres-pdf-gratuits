// Publications TikTok : choix des livres, carrousel de 4 images (1080 x 1920) et légendes.
// Français et anglais seulement. Utilisé par scripts/social-post.ts et /social/tiktok/….
import sharp, { type OverlayOptions } from "sharp";
import { pageDescription } from "./book-description";
import { mainTitle } from "./seo";
import { shortAuthor } from "./social-text";
import { formatAuthorName } from "./utils";

export type TikTokLang = "fr" | "en";

/** Environ 2 posts en français pour 1 en anglais. */
export const TIKTOK_WEIGHT: Record<TikTokLang, number> = { fr: 2, en: 1 };

/** Auteurs connus, tous dans le domaine public (morceaux de nom, avec leurs graphies). */
export const KNOWN_AUTHORS = [
  "Hugo", "Dumas", "Verne", "Maupassant", "Zola", "Flaubert", "Baudelaire", "Dosto", "Tolst",
  "Austen", "Brontë", "Bronte", "Dickens", "Shelley", "Stevenson", "Wells", "Carroll", "Conan Doyle", "Doyle",
];
const KNOWN_WORD = new RegExp(`(^|[^\\p{L}])(${KNOWN_AUTHORS.map((a) => (a === "Dosto" || a === "Tolst" ? `${a}\\p{L}*` : a)).join("|")})(?![\\p{L}])`, "iu");

export interface TikTokBook {
  slug: string;
  title: string;
  author: string;
  description?: string | null;
  descriptionSource?: string | null;
  language?: string | null;
  categories?: { category: { name: string } }[];
}

export const cleanTitle = (title: string) => mainTitle(title).replace(/[\s.,]+$/, "");
export const cleanAuthor = (author: string) => shortAuthor(formatAuthorName(author));

// Tomes, recueils et études : personne ne les cherche
const OBSCURE = /(tome|volume|\bvol\b|œuvres|oeuvres|works|morceaux|extraits|selections|episodes|letters|lettres|correspondance|études?|essai sur)/i;

/** Titre court et cherché, d'un auteur connu. */
export function tiktokEligible(book: TikTokBook): boolean {
  const title = cleanTitle(book.title);
  return KNOWN_WORD.test(book.author) && title.length >= 3 && title.length <= 45 && !OBSCURE.test(book.title);
}

const pick = <T>(list: T[], seed: string) => {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.codePointAt(0)!) >>> 0;
  return list[h % list.length];
};

/** Résumé en une ou deux phrases entières tirées de la vraie description, sinon null. */
export function summary(lang: TikTokLang, book: TikTokBook): string | null {
  const text = pageDescription(lang, book)?.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (!text) return null;
  // Phrases : le point d'une initiale (« H. G. Wells ») ne termine pas la phrase
  const sentences = text.split(/(?<=[.!?…])(?<!(?:^|[\s.(])\p{Lu}\.)\s+(?=[\p{Lu}«"“])/u);
  let out = "";
  for (const s of sentences) {
    if (`${out} ${s}`.trim().length > 230) break;
    out = `${out} ${s}`.trim();
  }
  return out.length >= 60 ? out : null;
}

const TEXT = {
  fr: {
    hooks: ["Un classique à lire au moins une fois", "100 % gratuit et légal", "Vous l'avez lu ?", "Le classique du soir"],
    summary: "De quoi ça parle ?",
    forWho: "Pour qui ?",
    forWhoBody: (genres: string, author: string) =>
      `${genres ? `Pour les amateurs de ${genres}.\n` : ""}Pour découvrir ${author}, en ligne ou en PDF.`,
    end: "PDF GRATUIT",
    pd: "Domaine public",
    address: "Tapez l'adresse",
    by: "de",
    captions: [
      (t: string, a: string) => `${t} de ${a} en PDF gratuit : où le lire en ligne ? Classique du domaine public, à lire sur livrespdfgratuits.com (adresse dans la bio). Vous l'avez lu ?`,
      (t: string, a: string) => `Lire ${t} de ${a} gratuitement : PDF et lecture en ligne sur livrespdfgratuits.com (adresse dans la bio). Domaine public. Vous l'avez aimé ?`,
      (t: string, a: string) => `${t}, ${a} : télécharger le PDF gratuit et légal sur livrespdfgratuits.com (adresse dans la bio). Quel classique lisez-vous ensuite ?`,
    ],
    tags: ["#livrepdf", "#booktokfrance", "#classiques", "#lecture", "#livregratuit"],
  },
  en: {
    hooks: ["A classic to read at least once", "100% free and legal", "Have you read it?", "Tonight's classic"],
    summary: "What is it about?",
    forWho: "Who is it for?",
    forWhoBody: (genres: string, author: string) =>
      `${genres ? `For readers of ${genres}.\n` : ""}A way to discover ${author}, online or as a PDF.`,
    end: "FREE PDF",
    pd: "Public domain",
    address: "Type the address",
    by: "by",
    captions: [
      (t: string, a: string) => `Where to read ${t} online for free? ${a}'s classic as a free PDF, public domain, on livrespdfgratuits.com (address in bio). Have you read it?`,
      (t: string, a: string) => `${t} by ${a}: free PDF download and online reading on livrespdfgratuits.com (address in bio). Public domain. Did you like it?`,
      (t: string, a: string) => `Read ${t} by ${a} for free, legally: livrespdfgratuits.com (address in bio). Which classic is next on your list?`,
    ],
    tags: ["#booktok", "#classicbooks", "#freebooks", "#publicdomain", "#bookrecommendations"],
  },
} as const;

export function tiktokCaption(lang: TikTokLang, book: TikTokBook): string {
  const t = TEXT[lang];
  const template = pick([...t.captions], book.slug);
  // 4 hashtags sur 5, pour ne pas répéter exactement la même ligne
  const skip = pick([1, 2, 3, 4], `${book.slug}#`);
  return `${template(cleanTitle(book.title), cleanAuthor(book.author))}\n\n${t.tags.filter((_, i) => i !== skip).join(" ")}`;
}

/** 4 si le livre a de quoi remplir un carrousel, sinon 1 (la couverture seule). */
export const slideCount = (lang: TikTokLang, book: TikTokBook) => (summary(lang, book) ? 4 : 1);

const W = 1080;
const H = 1920;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Découpe un texte en lignes d'au plus `max` caractères. */
function wrap(text: string, max: number): string[] {
  return text.split("\n").flatMap((paragraph) => {
    const lines: string[] = [""];
    for (const word of paragraph.split(" ")) {
      const last = lines[lines.length - 1];
      if (last && `${last} ${word}`.length > max) lines.push(word);
      else lines[lines.length - 1] = last ? `${last} ${word}` : word;
    }
    return lines;
  });
}

/** Lignes centrées à partir de y ; renvoie le SVG et la position sous le bloc. */
function block(text: string, y: number, size: number, color: string, bold = false): [string, number] {
  const max = Math.floor(900 / (size * (bold ? 0.62 : 0.55)));
  const lines = wrap(text, max);
  const svg = lines
    .map((l, i) => `<text x="540" y="${y + i * size * 1.35}" font-size="${size}" fill="${color}"${bold ? ' font-weight="bold"' : ""}>${esc(l)}</text>`)
    .join("");
  return [svg, y + lines.length * size * 1.35];
}

const layer = (body: string) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><g font-family="DejaVu Sans, Arial, sans-serif" text-anchor="middle">${body}</g></svg>`);

// TikTok recouvre le bas (légende) et la droite (boutons) : le texte reste entre 200 et 1500 px.
export async function renderSlide(n: number, lang: TikTokLang, book: TikTokBook, cover: Buffer): Promise<Buffer> {
  const t = TEXT[lang];
  const title = cleanTitle(book.title);
  const author = cleanAuthor(book.author);
  const place = async (height: number, top: number) => {
    const c = await sharp(cover).resize({ width: 760, height, fit: "inside" }).toBuffer({ resolveWithObject: true });
    return { input: c.data, left: Math.round((W - c.info.width) / 2), top: top + Math.round((height - c.info.height) / 2) };
  };
  const parts: OverlayOptions[] = [];
  let svg = "";
  let y: number;
  if (n === 1) {
    [svg] = block(pick([...t.hooks], book.slug), 260, 72, "#fca311", true);
    parts.push(await place(1000, 480));
    const [name] = block(`${title} · ${author}`, 1570, 40, "#ffffff");
    svg += name;
  } else {
    parts.push(await place(520, 180));
    const heading = n === 2 ? t.summary : n === 3 ? t.forWho : t.end;
    [svg, y] = block(heading, 860, n === 4 ? 100 : 66, "#fca311", true);
    if (n === 4) {
      const [a, y2] = block(`${t.pd} · ${title} ${t.by} ${author}`, y + 40, 40, "#ffffff");
      const [b, y3] = block(t.address, y2 + 90, 44, "#ffffff");
      const [c] = block("livrespdfgratuits.com", y3 + 40, 66, "#fca311", true);
      svg += a + b + c;
    } else {
      const genres = (book.categories ?? []).map((c) => c.category.name.toLowerCase()).slice(0, 2).join(lang === "fr" ? " et de " : " and ");
      // Les noms de genre du site sont en français : pas dans un texte anglais
      const body = n === 2 ? (summary(lang, book) ?? "") : t.forWhoBody(lang === "fr" ? genres : "", author);
      const [text] = block(body, y + 50, 46, "#ffffff");
      svg += text;
    }
  }
  return sharp({ create: { width: W, height: H, channels: 3, background: "#14213d" } })
    .composite([...parts, { input: layer(svg), left: 0, top: 0 }])
    .jpeg({ quality: 88 })
    .toBuffer();
}
