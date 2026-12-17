import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { allPublicSegments } from "@/i18n/segments";

/** Bloque le segment lui-même et ses sous-pages, sans toucher aux chemins qui commencent pareil. */
function exact(path: string): string[] {
  return [`${path}$`, `${path}/`];
}

// PDF : volontairement NON bloqués. Ils renvoient un en-tête `Link: rel="canonical"`
// vers la fiche du livre ; Google doit pouvoir les explorer pour lire cet en-tête.
// La recherche interne (?q=) et les filtres sont en noindex,follow côté page ;
// on évite en plus d'y dépenser du budget de crawl.
// Robots de recherche IA (citations et réponses) : explicitement autorisés, avec les mêmes
// interdictions que pour les autres robots (un groupe nommé ignore le groupe « * »).
const AI_BOTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "Bingbot",
  "Googlebot-Image",
  "DuckAssistBot",
  "Meta-ExternalAgent",
  "MistralAI-User",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  const disallow = [
          "/admin",
          "/api",
          // Règles robots.txt = préfixes : « /*/auth » bloquait aussi /en/author/… et
          // /en/authors, « /*/conta » (compte en portugais) bloquait /pt/contacto, etc.
          // Chaque segment est donc borné : fin d'URL ($) ou sous-chemin (/).
          ...exact("/compte"),
          ...exact("/auth"),
          // Mêmes pages dans les autres langues (/en/account, /de/konto…)
          ...allPublicSegments("compte").flatMap((s) => exact(`/*/${s}`)),
          ...exact("/*/auth"),
          // Téléchargement forcé (compteur) : la fiche et /pdf suffisent
          ...allPublicSegments("telecharger").flatMap((s) => exact(`/*/${s}`)),
          // Redirection aléatoire : aucune valeur pour l'index
          ...allPublicSegments("livre-au-hasard").flatMap((s) => [...exact(`/${s}`), ...exact(`/*/${s}`)]),
          // Recherche interne et combinaisons de filtres
          "/*?q=",
          "/*&q=",
          "/*?sort=",
          "/*&sort=",
  ];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      { userAgent: AI_BOTS, allow: "/", disallow },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
