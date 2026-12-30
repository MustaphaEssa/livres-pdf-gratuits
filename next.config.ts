import type { NextConfig } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://livrespdfgratuits.com";

// Anciennes fiches « œuvres complètes » : /livre/x et ses versions traduites (/en/book/x, /de/buch/x…)
// redirigées vers la page de l'auteur.
const BOOK_SEGMENTS = "book|buch|libro|livro|boek|kitap";
const LOCALE_PREFIXES = "en|es|ar|de|it|pt|nl|ru|tr|zh|ja";
function oldCollectedWorks(authorSlug: string, slugs: string[]) {
  const list = slugs.join("|");
  return [
    { source: `/livre/:slug(${list})`, destination: `/auteur/${authorSlug}`, statusCode: 301 as const },
    {
      source: `/:locale(${LOCALE_PREFIXES})/:seg(${BOOK_SEGMENTS})/:slug(${list})`,
      destination: `/auteur/${authorSlug}`,
      statusCode: 301 as const,
    },
  ];
}

const nextConfig: NextConfig = {
  // Ne pas annoncer la techno du serveur (en-tête « x-powered-by: Next.js »)
  poweredByHeader: false,
  async rewrites() {
    return {
      // Avant les fichiers de public/ : la route vérifie que le livre est publié.
      beforeFiles: [{ source: "/uploads/books/:path*", destination: "/fichiers-livres/books/:path*" }],
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    return [
      {
        // Le middleware (www → sans www) ne voit pas /uploads : sans cette règle, chaque
        // fichier existait aussi en www.
        source: "/uploads/:path*",
        has: [{ type: "host", value: `www.${new URL(SITE_URL).host}` }],
        destination: `${SITE_URL}/uploads/:path*`,
        statusCode: 301,
      },
      // Anciennes fiches retirées (404 dans la Search Console) → l'équivalent le plus proche
      { source: "/livre/candide", destination: "/livre/candide-ou-l-optimisme-brivox", statusCode: 301 },
      { source: "/livre/oeuvres-completes-de-victor-hugo-01hugo", destination: "/auteur/victor-hugo", statusCode: 301 },
      { source: "/livre/uvres-completes-de-alfred-de-musset", destination: "/auteur/alfred-de-musset", statusCode: 301 },
      // Œuvres complètes retirées (404, 23 déc.) → page de l'auteur, dans toutes les langues
      ...oldCollectedWorks("george-sand", ["oeuvres-completes-de-george-sand", "theatre-complet-de-george-sand"]),
      ...oldCollectedWorks("alfred-de-musset", ["oeuvres-completes-de-alfred-de-musset"]),
      ...oldCollectedWorks("jean-racine", ["oeuvres-de-jean-racine"]),
      ...oldCollectedWorks("moliere", [
        "oeuvres-de-moliere-nouv-ed-rev-sur-les-plus-anciennes-impressions-et-augm-des-variantes-de-notices-de-notes-d-un-lexique-des-mots-et-locutions-remarquables-d-un-portrait-de-facsimile-etc-liuoft",
      ]),
      ...oldCollectedWorks("victor-hugo", ["oeuvres-completes-de-victor-hugo-17hugo", "theatre-de-victor-hugo-01hugo"]),
      ...oldCollectedWorks("honore-de-balzac", ["oeuvres-completes-de-honore-de-balzac"]),
      ...oldCollectedWorks("jean-jacques-rousseau", ["uvres-complettes-de-j-j-rousseau-citoyen-de-geneve"]),
      { source: "/auteur/hugo-victor-1802-1885", destination: "/auteur/victor-hugo", statusCode: 301 },
      // PDF supprimés dont la fiche existe encore
      { source: "/uploads/books/modeste-mignon-lzuoft.pdf", destination: "/livre/modeste-mignon", statusCode: 301 },
      {
        source: "/uploads/books/honore-de-balzac-madame-firmiani-1832-fr-e.-app.pdf",
        destination: "/livre/honore-de-balzac-madame-firmiani-1832-fr",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        // PDF et EPUB d'un livre : la page de référence pour Google est la fiche. Ici et pas
        // seulement dans la route /uploads, car Next sert directement (sans passer par
        // elle) les fichiers présents au démarrage.
        source: "/uploads/books/:slug.(pdf|epub)",
        headers: [{ key: "Link", value: `<${SITE_URL}/livre/:slug>; rel="canonical"` }],
      },
      {
        // HTTPS imposé au navigateur pendant 1 an (HSTS)
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Volontairement sans script-src : AdSense et Analytics chargent des domaines variables
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
        ],
      },
      {
        // Couvertures, photos, PDF importés : 7 jours en cache navigateur (au lieu de
        // max-age=0, qui forçait une revalidation à chaque visite). Un fichier
        // remplacé (réimport) reste servi au pire 7 jours dans son ancienne version.
        // Pas /uploads/books : la route fixe la même durée, sauf pour un fichier refusé.
        source: "/uploads/:path((?!books/).*)",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
  images: {
    // Uniquement nos images et les avatars Google : « ** » faisait de /_next/image
    // un optimiseur ouvert à n'importe quel site (bande passante, CPU).
    remotePatterns: [
      { protocol: "https", hostname: new URL(SITE_URL).hostname },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
    // Les couvertures/photos ne changent jamais → on cache les versions
    // optimisées 1 an (évite de re-optimiser à chaque visite, soulage le CPU VPS)
    minimumCacheTTL: 31536000,
  },
  // pdfjs-dist est requis au runtime (pour compter les pages PDF côté serveur)
  // au lieu d'être inclus dans le bundle serveur de Next.
  serverExternalPackages: ["pdfjs-dist"],
  experimental: {
    serverActions: {
      bodySizeLimit: "50mb",
    },
  },
};

export default nextConfig;
