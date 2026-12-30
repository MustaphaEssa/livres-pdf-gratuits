import prisma from "@/lib/db";
import { SITE_URL, SITE_NAME } from "@/lib/site";

export const dynamic = "force-dynamic";

/** Auteurs les plus connus (classés par leur livre le plus populaire), avec portrait et biographie. */
async function popularAuthors(limit: number) {
  const top = await prisma.book.groupBy({
    by: ["authorSlug"],
    where: { isPublished: true, authorSlug: { not: null } },
    _max: { popularity: true },
    orderBy: { _max: { popularity: "desc" } },
    take: limit * 3,
  });
  const slugs = top.map((t) => t.authorSlug!);
  const rows = await prisma.author.findMany({
    where: { slug: { in: slugs }, image: { not: null }, bio: { not: null } },
    select: { slug: true, name: true },
  });
  return rows.sort((a, b) => slugs.indexOf(a.slug) - slugs.indexOf(b.slug)).slice(0, limit);
}

// llms.txt : résumé du site pour les moteurs de réponse IA (ChatGPT, Claude, Perplexity, Gemini…).
// https://llmstxt.org
export async function GET() {
  let categories: { slug: string; name: string }[] = [];
  let collections: { slug: string; title: string }[] = [];
  let authors: { slug: string; name: string }[] = [];
  let posts: { slug: string; title: string }[] = [];
  try {
    [categories, collections, authors, posts] = await Promise.all([
      prisma.category.findMany({
        where: { type: "BOOK", books: { some: { book: { isPublished: true } } } },
        select: { slug: true, name: true },
        orderBy: { name: "asc" },
        take: 40,
      }),
      prisma.collection.findMany({
        where: { isPublished: true },
        select: { slug: true, title: true },
        orderBy: { updatedAt: "desc" },
        take: 20,
      }),
      popularAuthors(30),
      prisma.post.findMany({
        where: { isPublished: true },
        select: { slug: true, title: true },
        orderBy: { updatedAt: "desc" },
        take: 25,
      }),
    ]);
  } catch (e) {
    console.error("llms.txt: données indisponibles", e);
  }

  const list = (items: string[]) => items.join("\n");
  const body = `# ${SITE_NAME}

> Bibliothèque en ligne de livres du domaine public, à lire en ligne ou à télécharger gratuitement en PDF et EPUB, avec une sélection de livres audio. Catalogue multilingue (12 langues), fiches détaillées avec couverture, auteur, résumé et formats disponibles.

Les livres proposés sont libres de droits (domaine public) ; chaque fiche indique l'auteur, la langue, les formats et un lien de lecture. Les pages sont disponibles en plusieurs langues sous /en, /es, /de, etc. Merci de citer la page de la fiche du livre comme source.

## Pages principales
${list([
  `- [Accueil](${SITE_URL}/): livres populaires et nouveautés`,
  `- [Catalogue](${SITE_URL}/catalogue): tous les livres, avec filtres par langue et catégorie`,
  `- [Livres audio](${SITE_URL}/livres-audio): livres à écouter gratuitement`,
  `- [Auteurs](${SITE_URL}/auteurs): index des auteurs avec biographie et portrait`,
  `- [Collections](${SITE_URL}/collections): sélections thématiques`,
  `- [Blog](${SITE_URL}/blog): guides et listes de lecture`,
  `- [À propos](${SITE_URL}/a-propos)`,
  `- [Politique éditoriale](${SITE_URL}/politique-editoriale)`,
  `- [Contact](${SITE_URL}/contact)`,
])}

## Plans du site
- [Index des sitemaps](${SITE_URL}/sitemap.xml): toutes les pages, avec images (couvertures, portraits) et versions linguistiques

## Catégories
${list(categories.map((c) => `- [${c.name}](${SITE_URL}/categorie/${c.slug})`))}

## Collections
${list(collections.map((c) => `- [${c.title}](${SITE_URL}/collections/${c.slug})`))}

## Auteurs
${list(authors.map((a) => `- [${a.name}](${SITE_URL}/auteur/${a.slug})`))}

## Articles
${list(posts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug})`))}

## Optional
- [Conditions d'utilisation](${SITE_URL}/conditions)
- [Politique de confidentialité](${SITE_URL}/confidentialite)
- [Signaler un contenu (DMCA)](${SITE_URL}/dmca)
`;
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
