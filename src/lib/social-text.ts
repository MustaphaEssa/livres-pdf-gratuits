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
