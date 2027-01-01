import "server-only";
import prisma from "@/lib/db";
import { formatAuthorName } from "@/lib/utils";
import { localizedBio, bioLocales } from "@/lib/author-bios";
import { authorIndexLocales } from "@/i18n/seo";
import type { Locale } from "@/i18n/config";

// Ré-export pour compatibilité des imports existants
export { formatAuthorName };

export interface AuthorInfo {
  name: string;
  image: string | null;
  bio: string | null;
  birthYear: number | null;
  deathYear: number | null;
}

// Fiche auteur depuis la base (photo + bio + dates, stockées localement).
// Repli sur le nom formaté si aucune fiche n'existe encore.
export async function getAuthorInfo(
  slug: string,
  fallbackRawName: string,
  locale: Locale = "fr"
): Promise<AuthorInfo> {
  const a = await prisma.author.findUnique({ where: { slug } });
  if (a) {
    return {
      name: a.name,
      image: a.image,
      bio: localizedBio(locale, a),
      birthYear: a.birthYear,
      deathYear: a.deathYear,
    };
  }
  return {
    name: formatAuthorName(fallbackRawName),
    image: null,
    bio: null,
    birthYear: null,
    deathYear: null,
  };
}

/**
 * Langues où la fiche auteur est indexée (cf. authorIndexLocales). Même calcul que
 * le sitemap : une page listée dans le sitemap n'est jamais en noindex.
 */
export async function getAuthorIndexLocales(slug: string): Promise<Locale[]> {
  const [a, books] = await Promise.all([
    prisma.author.findUnique({ where: { slug }, select: { bio: true, bioI18n: true } }),
    prisma.book.groupBy({ by: ["language", "mediaType"], where: { authorSlug: slug, isPublished: true } }),
  ]);
  return authorIndexLocales(a ? bioLocales(a) : [], books);
}
