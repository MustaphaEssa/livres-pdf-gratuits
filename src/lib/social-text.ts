import { mainTitle } from "@/lib/seo";
// Textes des publications sociales (scripts/social-post.ts et flux RSS lu par Pinterest).
const SITE_NAME = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://livrespdfgratuits.com").host;

// Une langue absente d'ici est ignorée
export const SOCIAL_TEXT = {
  fr: {
    pitch: (author: string) => `par ${author} — à lire en ligne et à télécharger gratuitement en PDF.`,
    bio: `🔗 Lien dans la bio : ${SITE_NAME}`,
    tags: "#livresgratuits #lecture #livres #classiques #domainepublic",
  },
  en: {
    pitch: (author: string) => `by ${author} — free to read online and download as PDF.`,
    bio: `🔗 Link in bio: ${SITE_NAME}`,
    tags: "#freebooks #ebooks #classicbooks #publicdomain #reading",
  },
} as const;
export type SocialLang = keyof typeof SOCIAL_TEXT;

/** SocialShare.externalId d'un livre ajouté au flux RSS (pas d'identifiant d'épingle). */
export const PINTEREST_RSS_ID = "rss";

// ---------------------------------------------------------------- Pinterest
// Pinterest classe les épingles sur des phrases et des mots-clés, pas sur des hashtags.

export interface PinBook {
  title: string;
  author: string; // déjà formaté (formatAuthorName)
  description?: string | null; // résumé dans la langue de l'épingle
  pdfUrl?: string | null;
  epubUrl?: string | null;
}

/** « L. Frank (Lyman Frank) Baum » → « L. Frank Baum ». */
export const shortAuthor = (s: string) => s.replace(/\s*\([^)]*\)/g, "").trim() || s;

/** Formats réellement proposés pour ce livre (« PDF & EPUB »…). */
export const pinFormats = (b: Pick<PinBook, "pdfUrl" | "epubUrl">) =>
  [b.pdfUrl && "PDF", b.epubUrl && "EPUB"].filter(Boolean).join(" & ");

const short = (s: string, max: number) => (s.length <= max ? s : `${s.slice(0, max - 1).trimEnd()}…`);

/** « Titre de Auteur – PDF gratuit », 100 caractères max (le titre est raccourci, pas la fin). */
export function pinTitle(lang: SocialLang, b: PinBook): string {
  const f = pinFormats(b);
  const author = shortAuthor(b.author);
  const end =
    lang === "fr"
      ? ` de ${author} – ${f ? `${f} gratuit` : "livre gratuit"}`
      : ` by ${author} – Free ${f || "book"}`;
  return short(`${short(mainTitle(b.title), Math.max(20, 100 - end.length))}${end}`, 100);
}

export function pinDescription(lang: SocialLang, b: PinBook): string {
  const f = pinFormats(b);
  const cta =
    lang === "fr"
      ? `À lire en ligne${f ? ` ou à télécharger gratuitement en ${f}` : " gratuitement"}. Classique du domaine public.`
      : `Read it online${f ? ` or download it free as ${f}` : " for free"}. A public domain classic.`;
  const intro = b.description ? short(b.description.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(), 500 - cta.length - 1) : "";
  return `${intro || `${mainTitle(b.title)}, ${b.author}.`} ${cta}`;
}

export const pinAlt = (lang: SocialLang, b: PinBook) =>
  short(lang === "fr" ? `Couverture du livre ${b.title} de ${b.author}` : `Cover of ${b.title} by ${b.author}`, 500);
