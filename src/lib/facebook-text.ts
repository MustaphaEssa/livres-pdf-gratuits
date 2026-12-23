import { mainTitle } from "@/lib/seo";
import { shortAuthor } from "@/lib/social-text";

// Textes des publications Facebook (scripts/facebook-post.ts).
// Plusieurs modèles par langue, choisis selon le livre : la page ne répète plus
// la même phrase à chaque post, et chaque post finit par une question pour inviter
// à commenter (les commentaires comptent beaucoup pour la portée Facebook).

export interface FbBook {
  id: string;
  title: string;
  author: string; // déjà formaté (formatAuthorName)
  description?: string | null;
  publishedYear?: number | null;
  pageCount?: number | null;
}

/** Première phrase du résumé, sans HTML, 220 caractères max. Vide si pas de résumé. */
export function teaser(description?: string | null, max = 220): string {
  if (!description) return "";
  const text = description.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (text.length < 40) return "";
  // Le point d'une initiale ou d'une abréviation (« H. G. », « Mr. ») ne finit pas la phrase
  const first = text.match(/^.{40,}?(?<!(?<!\p{L})(?:\p{Lu}|Mr|Mrs|Dr|St|Mme))[.!?](?=\s|$)/u)?.[0] ?? text;
  return first.length <= max ? first : `${first.slice(0, max - 1).trimEnd()}…`;
}

// Petit hachage stable : un même livre garde toujours le même modèle.
function pick<T>(list: readonly T[], seed: string): T {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return list[h % list.length];
}

const details = (b: FbBook, lang: "fr" | "en") => {
  const parts: string[] = [];
  if (b.publishedYear) parts.push(lang === "fr" ? `Édition de ${b.publishedYear}` : `${b.publishedYear} edition`);
  if (b.pageCount) parts.push(lang === "fr" ? `${b.pageCount} pages` : `${b.pageCount} pages`);
  return parts.length ? `📅 ${parts.join(" · ")}` : "";
};

const TEMPLATES = {
  fr: {
    hooks: [
      (b: FbBook) => `📖 ${b.title}, de ${b.author}`,
      (b: FbBook) => `Un classique à (re)découvrir : ${b.title} de ${b.author} 📚`,
      (b: FbBook) => `Ce soir, on lit quoi ? ${b.title}, de ${b.author} 🌙`,
      (b: FbBook) => `${b.author} vous connaissez ? Voici ${b.title} 📖`,
    ],
    questions: [
      "L'avez-vous déjà lu ? Dites-le en commentaire 👇",
      "Vous le conseilleriez à qui ? 💬",
      "Plutôt version papier ou PDF pour ce genre de livre ? 💬",
      "Quel autre livre de cet auteur aimeriez-vous trouver ici ? 👇",
    ],
    cta: "👉 Gratuit, à lire en ligne ou en PDF :",
    tags: "#livresgratuits #lecture #classiques",
  },
  en: {
    hooks: [
      (b: FbBook) => `📖 ${b.title} by ${b.author}`,
      (b: FbBook) => `A classic worth (re)discovering: ${b.title} by ${b.author} 📚`,
      (b: FbBook) => `Looking for your next read? ${b.title} by ${b.author} 🌙`,
      (b: FbBook) => `Have you read ${b.author}? Start with ${b.title} 📖`,
    ],
    questions: [
      "Have you read it? Tell us in the comments 👇",
      "Who would you recommend it to? 💬",
      "Paper or PDF for a book like this? 💬",
      "Which other book by this author should we add? 👇",
    ],
    cta: "👉 Free to read online or download as PDF:",
    tags: "#freebooks #reading #classicbooks",
  },
} as const;

export type FbLang = keyof typeof TEMPLATES;
export const FB_LANGS = Object.keys(TEMPLATES) as FbLang[];

/** Légende complète d'un post livre (le lien est ajouté à la fin). */
export function bookCaption(b: FbBook, lang: FbLang, link: string): string {
  const t = TEMPLATES[lang];
  const lines = [
    // Titre sans le sous-titre de catalogue
    pick(t.hooks, b.id)({ ...b, title: mainTitle(b.title), author: shortAuthor(b.author) }),
    teaser(b.description),
    details(b, lang),
    pick(t.questions, `${b.id}q`),
    `${t.cta}\n${link}`,
    t.tags,
  ];
  return lines.filter(Boolean).join("\n\n");
}
