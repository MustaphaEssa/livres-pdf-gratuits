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
// Les robots d'ENTRAÎNEMENT (GPTBot, ClaudeBot, Google-Extended, CCBot…) n'y figurent pas :
// Cloudflare les bloque et ajoute leurs « Disallow: / » en tête de ce fichier.
const AI_BOTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Bingbot",
  "Googlebot-Image",
  "DuckAssistBot",
  "MistralAI-User",
];

// Combinaisons de filtres du catalogue : nombre quasi infini d'URL. Un filtre seul reste
// explorable ; dès qu'il y en a deux (ex. ?category=a&category=b), on bloque.
const FILTERS = ["category", "language", "audio"];
const COMBINED_FILTERS = FILTERS.flatMap((a) => FILTERS.map((b) => `/*?*${a}=*&${b}=`));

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
          ...COMBINED_FILTERS,
  ];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      { userAgent: AI_BOTS, allow: "/", disallow },
      // Robot très bavard (plusieurs milliers de requêtes par jour) : on lui demande d'espacer
      // ses visites de 10 s. Google n'est volontairement pas concerné.
      { userAgent: "Applebot", allow: "/", disallow, crawlDelay: 10 },
      // Robot Google hors recherche (usages internes) : très gourmand en bande passante.
      // Sans effet sur l'indexation, assurée par Googlebot.
      { userAgent: "GoogleOther", disallow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
