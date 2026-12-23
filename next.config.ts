import type { NextConfig } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://livrespdfgratuits.com";

const nextConfig: NextConfig = {
  // Ne pas annoncer la techno du serveur (en-tête « x-powered-by: Next.js »)
  poweredByHeader: false,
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
        source: "/uploads/:path*",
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
