import { Prisma } from "@prisma/client";
import { accentInsensitiveIds } from "@/lib/accent-search";
import prisma, { adminPrisma, bySlug } from "@/lib/db";
import { slugify } from "@/lib/utils";
import { isLowValueBook } from "@/lib/book-quality";
import { isGenericAuthor } from "@/i18n/format";

// Cache mémoire court pour les agrégats recalculés à chaque visite (accueil,
// catalogue, auteurs) : groupBy sur ~10 000 livres. Le process PM2 est long,
// 10 minutes de fraîcheur suffisent pour des compteurs.
const AGG_TTL = 10 * 60 * 1000;
const aggCache = new Map<string, { at: number; value: Promise<unknown> }>();
function memoAgg<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const hit = aggCache.get(key);
  if (hit && Date.now() - hit.at < AGG_TTL) return hit.value as Promise<T>;
  const value = fn().catch((e) => {
    aggCache.delete(key); // pas de cache sur échec
    throw e;
  });
  aggCache.set(key, { at: Date.now(), value });
  return value;
}

// Nombre de livres par page du catalogue
export const PAGE_SIZE = 12;

export type SortOption = "popular" | "newest" | "title-asc" | "title-desc";

const bookWithCategories = Prisma.validator<Prisma.BookDefaultArgs>()({
  include: {
    categories: {
      include: { category: { select: { name: true, slug: true } } },
    },
  },
});

export type BookWithCategories = Prisma.BookGetPayload<typeof bookWithCategories> & {
  /** Titre complet, présent sur les lectures publiques (voir lib/db) */
  fullTitle?: string;
};

function orderByFor(sort: SortOption): Prisma.BookOrderByWithRelationInput {
  switch (sort) {
    case "newest":
      return { createdAt: "desc" };
    case "title-asc":
      return { title: "asc" };
    case "title-desc":
      return { title: "desc" };
    case "popular":
    default:
      return { downloadCount: "desc" };
  }
}

// Livres mis en avant pour la page d'accueil
export async function getFeaturedBooks(limit = 6): Promise<BookWithCategories[]> {
  return prisma.book.findMany({
    where: { isPublished: true, isFeatured: true, mediaType: "PDF" },
    include: bookWithCategories.include,
    orderBy: { downloadCount: "desc" },
    take: limit,
  });
}

// Classement par importance réelle : score de popularité externe (Gutenberg / Internet
// Archive / Wikipédia, cf. scripts/compute-popularity.mjs), puis téléchargements du site.
const BY_POPULARITY: Prisma.BookOrderByWithRelationInput[] = [{ popularity: "desc" }, { downloadCount: "desc" }];

/**
 * Livres importants d'une langue (ou de toutes), un par auteur : d'abord ceux qui ont une
 * présentation rédigée par nous, puis le reste, par score de popularité dans chaque groupe.
 */
async function presentedFirst(language: string | undefined, limit: number): Promise<BookWithCategories[]> {
  const pick = (where: Prisma.BookWhereInput) =>
    prisma.book.findMany({
      where: { isPublished: true, mediaType: "PDF", ...(language ? { language } : {}), ...where },
      include: bookWithCategories.include,
      orderBy: BY_POPULARITY,
      distinct: ["author"], // un livre par auteur : rangée variée
      take: limit,
    });
  const presented = await pick({ descriptionSource: { startsWith: "editorial" } });
  if (presented.length >= limit) return presented;
  const rest = await pick({ author: { notIn: presented.map((b) => b.author) } });
  return [...presented, ...rest].slice(0, limit);
}

// Livres par langue (étagères de l'accueil)
export async function getBooksByLang(language: string, limit = 8): Promise<BookWithCategories[]> {
  return presentedFirst(language, limit);
}

/**
 * Sélection « à la une » de l'accueil, dans la langue de la page ; sans langue (ou si
 * elle n'a pas assez de livres) : les plus importants toutes langues confondues.
 */
export async function getHomePicks(language: string | null, limit = 6): Promise<BookWithCategories[]> {
  const picked = language ? await presentedFirst(language, limit) : [];
  if (picked.length >= limit) return picked;
  const rest = (await presentedFirst(undefined, limit)).filter(
    (b) => !picked.some((p) => p.id === b.id || p.author === b.author)
  );
  return [...picked, ...rest].slice(0, limit);
}

// Derniers livres ajoutés
export async function getLatestBooks(limit = 6): Promise<BookWithCategories[]> {
  const books = await prisma.book.findMany({
    where: { isPublished: true, mediaType: "PDF" },
    include: bookWithCategories.include,
    orderBy: { createdAt: "desc" },
    // Un livre par auteur : sinon un import récent d'un seul auteur remplit toute la rangée
    distinct: ["author"],
    take: limit,
  });
  return books;
}

export interface SearchBooksParams {
  query?: string;
  category?: string;
  language?: string;
  sort?: SortOption;
  page?: number;
  pageSize?: number;
}

export interface SearchBooksResult {
  books: BookWithCategories[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Recherche paginée du catalogue (titre/auteur + filtres catégorie/langue + tri)
export async function searchBooks(
  params: SearchBooksParams
): Promise<SearchBooksResult> {
  const {
    query,
    category,
    language,
    sort = "popular",
    page = 1,
    pageSize = PAGE_SIZE,
  } = params;

  const where: Prisma.BookWhereInput = { isPublished: true, mediaType: "PDF" };

  if (query) {
    // PostgreSQL : `mode: "insensitive"` pour une recherche insensible à la casse
    where.OR = [
      { title: { contains: query, mode: "insensitive" } },
      { author: { contains: query, mode: "insensitive" } },
      { description: { contains: query, mode: "insensitive" } },
    ];
  }

  if (category) {
    where.categories = { some: { category: { slug: category } } };
  }

  if (language) {
    where.language = language;
  }

  const currentPage = Math.max(1, page);

  const [total, books] = await Promise.all([
    prisma.book.count({ where }),
    prisma.book.findMany({
      where,
      include: bookWithCategories.include,
      orderBy: orderByFor(sort),
      skip: (currentPage - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  return {
    books,
    total,
    page: currentPage,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
}

export interface BookSuggestions {
  sameAuthor: BookWithCategories[];
  genre: BookWithCategories[];
  similar: BookWithCategories[];
}

/**
 * Suggestions de la fiche livre, sans doublon d'une section à l'autre.
 * - Même auteur : la langue du livre d'abord, puis ses autres langues.
 * - Même genre et « comme celui-ci » : uniquement la langue du livre (le lecteur doit
 *   pouvoir les lire), les plus populaires d'abord, un par auteur, sans les revues,
 *   bulletins ni catalogues. Une section trop pauvre reste courte plutôt que de se
 *   remplir de livres dans une autre langue.
 */
export async function getBookSuggestions(
  book: {
    id: string;
    author: string;
    authorSlug: string | null;
    language: string;
    mediaType: string;
    categories: { categoryId: string }[];
  },
  limit = 4
): Promise<BookSuggestions> {
  const mediaType = book.mediaType === "AUDIO" ? "AUDIO" : "PDF";
  const { language } = book;
  const base: Prisma.BookWhereInput = { isPublished: true, mediaType, id: { not: book.id } };
  const find = (where: Prisma.BookWhereInput, take: number) =>
    prisma.book.findMany({
      where: { ...base, ...where },
      include: bookWithCategories.include,
      orderBy: BY_POPULARITY,
      take,
    });
  // Large réserve : les doublons d'auteur et les revues sont écartés ensuite
  const pool = limit * 10;
  const inCategories = (ids: string[]) =>
    ids.length ? find({ language, categories: { some: { categoryId: { in: ids } } } }, pool) : Promise.resolve([]);

  // « Auteur inconnu » et assimilés ne désignent pas un même auteur
  const authorSlug = book.authorSlug && !isGenericAuthor(book.author) ? book.authorSlug : null;
  const categoryIds = book.categories.map((c) => c.categoryId);

  const [authorSameLang, authorOtherLang, genrePool, categoryPool, languagePool] = await Promise.all([
    authorSlug ? find({ authorSlug, language }, limit) : Promise.resolve([]),
    authorSlug ? find({ authorSlug, language: { not: language } }, limit) : Promise.resolve([]),
    inCategories(categoryIds.slice(0, 1)),
    inCategories(categoryIds),
    find({ language }, pool),
  ]);

  const sameAuthor = [...authorSameLang, ...authorOtherLang].slice(0, limit);

  const usedIds = new Set(sameAuthor.map((b) => b.id));
  const usedAuthors = new Set([book.author, ...sameAuthor.map((b) => b.author)]);
  const pick = (candidates: BookWithCategories[]) => {
    const picked: BookWithCategories[] = [];
    for (const b of candidates) {
      if (picked.length >= limit) break;
      if (usedIds.has(b.id) || isLowValueBook(b)) continue;
      if (!isGenericAuthor(b.author) && usedAuthors.has(b.author)) continue;
      picked.push(b);
      usedIds.add(b.id);
      usedAuthors.add(b.author);
    }
    return picked;
  };

  const genre = pick(genrePool);
  // Complète avec les livres populaires de la même langue, tous genres
  const similar = pick([...categoryPool, ...languagePool]);

  return { sameAuthor, genre, similar };
}

// Fiche auteur (bio, photo, dates) depuis la table Author
export async function getAuthorProfile(authorSlug: string | null) {
  if (!authorSlug) return null;
  return prisma.author.findUnique({
    where: { slug: authorSlug },
    select: { slug: true, name: true, image: true, bio: true, bioI18n: true, birthYear: true, deathYear: true },
  });
}

// Livres d'un auteur (paginés) + nom affiché de l'auteur
export async function getBooksByAuthorSlug(
  authorSlug: string,
  page = 1,
  pageSize = PAGE_SIZE
): Promise<SearchBooksResult & { authorName: string | null }> {
  // Livres PDF de l'auteur ; à défaut, ses livres audio (sinon les auteurs « audio
  // seulement », liés depuis leurs fiches et listés dans le sitemap, tombaient en 404).
  let where: Prisma.BookWhereInput = { isPublished: true, authorSlug, mediaType: "PDF" };
  let total = await prisma.book.count({ where });
  if (total === 0) {
    where = { isPublished: true, authorSlug, mediaType: "AUDIO" };
    total = await prisma.book.count({ where });
  }
  const currentPage = Math.max(1, page);

  const books = await prisma.book.findMany({
    where,
    include: bookWithCategories.include,
    orderBy: { downloadCount: "desc" },
    skip: (currentPage - 1) * pageSize,
    take: pageSize,
  });

  return {
    books,
    total,
    page: currentPage,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
    authorName: books[0]?.author ?? null,
  };
}

// Liste des auteurs (slug + nom + photo + nombre de livres), triée par nom.
// Le nom et la photo proviennent de la table Author quand elle est remplie.
export function getAuthorsWithCounts(): Promise<
  { slug: string; name: string; count: number; image: string | null }[]
> {
  return memoAgg("authors", getAuthorsWithCountsRaw);
}

async function getAuthorsWithCountsRaw(): Promise<
  { slug: string; name: string; count: number; image: string | null }[]
> {
  const rows = await prisma.book.groupBy({
    by: ["authorSlug", "author"],
    where: { isPublished: true, authorSlug: { not: null }, mediaType: "PDF" },
    _count: { _all: true },
  });

  const bySlug = new Map<
    string,
    { slug: string; name: string; count: number; image: string | null }
  >();
  for (const r of rows) {
    const slug = r.authorSlug as string;
    const existing = bySlug.get(slug);
    if (existing) {
      existing.count += r._count._all;
    } else {
      bySlug.set(slug, { slug, name: r.author, count: r._count._all, image: null });
    }
  }

  // Enrichit avec la fiche Author (nom affichable propre + photo)
  const authors = await prisma.author.findMany({
    where: { slug: { in: Array.from(bySlug.keys()) } },
    select: { slug: true, name: true, image: true },
  });
  for (const a of authors) {
    const e = bySlug.get(a.slug);
    if (e) {
      e.name = a.name;
      e.image = a.image;
    }
  }

  return Array.from(bySlug.values()).sort((a, b) =>
    a.name.localeCompare(b.name, "fr")
  );
}

// Fiche d'un livre par slug. Fiche, lecture, PDF et téléchargement : un livre dépublié est introuvable partout
// (404), pas seulement absent des listes.
export async function getBookBySlug(
  slug: string
): Promise<BookWithCategories | null> {
  const book = await prisma.book.findUnique({
    where: { slug, isPublished: true },
    include: bookWithCategories.include,
  });
  // Ancienne adresse : la page redirige vers book.slug
  return book ?? prisma.book.findFirst({ where: { oldSlugs: { has: slug }, isPublished: true }, include: bookWithCategories.include });
}

// Catégories avec le nombre de livres publiés dans chacune
export function getCategoriesWithCounts() {
  return memoAgg("categories", getCategoriesWithCountsRaw);
}

async function getCategoriesWithCountsRaw() {
  const categories = await prisma.category.findMany({
    where: { type: "BOOK" },
    orderBy: { name: "asc" },
    include: {
      _count: {
        select: {
          books: { where: { book: { isPublished: true, mediaType: "PDF" } } },
        },
      },
    },
  });

  return categories.map((cat) => ({
    name: cat.name,
    slug: cat.slug,
    count: cat._count.books,
  }));
}

// ==================== LIVRES AUDIO ====================

// Tout ce qui s'écoute : les livres audio et les livres PDF qui ont une version audio
// (playlist non vide).
const LISTENABLE: Prisma.BookWhereInput = {
  isPublished: true,
  OR: [
    { mediaType: "AUDIO" },
    { AND: [{ audioTracks: { not: null } }, { NOT: { audioTracks: { in: ["", "[]"] } } }] },
  ],
};

// Livres audio publiés (paginés) pour la page /livres-audio, y compris les PDF avec version audio
export async function getAudiobooks(
  page = 1,
  pageSize = PAGE_SIZE,
  sort: SortOption = "newest"
): Promise<SearchBooksResult> {
  const where = LISTENABLE;
  const currentPage = Math.max(1, page);

  const [total, books] = await Promise.all([
    prisma.book.count({ where }),
    prisma.book.findMany({
      where,
      include: bookWithCategories.include,
      orderBy: orderByFor(sort),
      skip: (currentPage - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  return {
    books,
    total,
    page: currentPage,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
}

// Quelques livres audio récents (accueil, encarts…), y compris les PDF avec version audio
export async function getLatestAudiobooks(limit = 6): Promise<BookWithCategories[]> {
  return prisma.book.findMany({
    where: LISTENABLE,
    include: bookWithCategories.include,
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}

// Parse la playlist JSON d'un livre audio en liste de pistes typées
export interface AudioTrackItem {
  title: string;
  url: string;
  duration: number;
}
export function parseAudioTracks(raw: string | null | undefined): AudioTrackItem[] {
  if (!raw) return [];
  try {
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr
      .filter((t) => t && typeof t.url === "string")
      .map((t, i) => ({
        title: typeof t.title === "string" && t.title ? t.title : `Chapitre ${i + 1}`,
        url: t.url,
        duration: typeof t.duration === "number" ? t.duration : 0,
      }));
  } catch {
    return [];
  }
}

export interface CreateBookInput {
  slug: string;
  title: string;
  shortTitle?: string | null;
  author: string;
  description?: string | null;
  pdfUrl: string | null;
  license?: string | null;
  externalUrl?: string | null;
  purchaseUrl?: string | null;
  pdfSize?: number | null;
  pageCount?: number | null;
  coverImage?: string | null;
  language?: string;
  publishedYear?: number | null;
  isbn?: string | null;
  publisher?: string | null;
  rating?: number;
  isFeatured?: boolean;
  isPublished?: boolean;
  categorySlug?: string;
}

// Crée un livre (avec relation catégorie optionnelle via son slug)
export async function createBook(
  input: CreateBookInput
): Promise<BookWithCategories> {
  const { categorySlug, ...data } = input;

  let categoryConnect: Prisma.BookCategoryCreateNestedManyWithoutBookInput | undefined;
  if (categorySlug) {
    const category = await adminPrisma.category.findUnique({
      where: { slug: categorySlug },
    });
    if (category) {
      categoryConnect = { create: [{ categoryId: category.id }] };
    }
  }

  return adminPrisma.book.create({
    data: {
      ...data,
      authorSlug: data.author ? slugify(data.author) : null,
      language: data.language ?? "fr",
      categories: categoryConnect,
    },
    include: bookWithCategories.include,
  });
}

// Vérifie si un slug de livre est déjà pris (optionnellement en excluant un id)
export async function slugExists(slug: string, exceptId?: string): Promise<boolean> {
  const count = await prisma.book.count({
    where: { ...bySlug(slug), ...(exceptId ? { id: { not: exceptId } } : {}) },
  });
  return count > 0;
}

export interface UpdateBookInput {
  title?: string;
  shortTitle?: string | null;
  author?: string;
  slug?: string;
  description?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  language?: string;
  publishedYear?: number | null;
  isbn?: string | null;
  publisher?: string | null;
  pageCount?: number | null;
  coverImage?: string | null;
  isFeatured?: boolean;
  isPublished?: boolean;
  categorySlug?: string;
}

// Met à jour un livre (métadonnées + catégorie optionnelle)
export async function updateBook(
  id: string,
  input: UpdateBookInput
): Promise<BookWithCategories> {
  const { categorySlug, ...data } = input;

  // Recalcule le slug auteur si l'auteur change
  const dataWithAuthorSlug: UpdateBookInput & { authorSlug?: string } =
    typeof data.author === "string"
      ? { ...data, authorSlug: slugify(data.author) }
      : data;

  // Remplace la catégorie si fournie
  if (categorySlug !== undefined) {
    const category = await adminPrisma.category.findUnique({
      where: { slug: categorySlug },
    });
    await adminPrisma.bookCategory.deleteMany({ where: { bookId: id } });
    if (category) {
      await adminPrisma.bookCategory.create({
        data: { bookId: id, categoryId: category.id },
      });
    }
  }

  return adminPrisma.book.update({
    where: { id },
    data: dataWithAuthorSlug,
    include: bookWithCategories.include,
  });
}

// Recalcule la note moyenne et le nombre d'avis approuvés d'un livre
export async function recomputeBookRating(bookId: string): Promise<void> {
  const agg = await prisma.review.aggregate({
    where: { bookId, isApproved: true },
    _avg: { rating: true },
    _count: true,
  });
  await prisma.book.update({
    where: { id: bookId },
    data: {
      rating: Math.round((agg._avg.rating ?? 0) * 10) / 10,
      ratingCount: agg._count,
    },
  });
}

// Récupère un livre par id
export async function getBookById(
  id: string
): Promise<BookWithCategories | null> {
  return adminPrisma.book.findUnique({
    where: { id },
    include: bookWithCategories.include,
  });
}

// Supprime un livre
export async function deleteBook(id: string): Promise<BookWithCategories | null> {
  const book = await adminPrisma.book.findUnique({
    where: { id },
    include: bookWithCategories.include,
  });
  if (!book) return null;
  await adminPrisma.book.delete({ where: { id } });
  return book;
}

// Incrémente le compteur de vues d'un livre
export async function incrementViewCount(id: string): Promise<void> {
  await prisma.book.update({
    where: { id },
    data: { viewCount: { increment: 1 } },
  });
}

// Incrémente le compteur de téléchargements et journalise le téléchargement
export async function registerDownload(
  bookId: string,
  meta?: {
    ipAddress?: string | null;
    userAgent?: string | null;
    userId?: string | null;
  }
): Promise<void> {
  await prisma.$transaction([
    prisma.book.update({
      where: { id: bookId },
      data: { downloadCount: { increment: 1 } },
    }),
    prisma.download.create({
      data: {
        bookId,
        userId: meta?.userId ?? null,
        ipAddress: meta?.ipAddress ?? null,
        userAgent: meta?.userAgent ?? null,
      },
    }),
  ]);
}

// Historique de téléchargements d'un utilisateur (livres distincts, récents)
export async function getUserDownloads(
  userId: string,
  limit = 50
): Promise<BookWithCategories[]> {
  const downloads = await prisma.download.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: {
      book: { include: bookWithCategories.include },
    },
  });
  // Dédoublonne par livre en gardant l'ordre
  const seen = new Set<string>();
  const books: BookWithCategories[] = [];
  for (const d of downloads) {
    if (!seen.has(d.bookId)) {
      seen.add(d.bookId);
      books.push(d.book);
      if (books.length >= limit) break;
    }
  }
  return books;
}

// Auteurs mis en avant sur l'accueil : ceux avec photo d'abord, puis les plus fournis.
// Exclut les auteurs génériques (« Auteur inconnu », « Anonyme »…).
const GENERIC_AUTHOR = /^(auteur inconnu|inconnu|anonyme|anonymous|unknown|various|divers)$/i;
export async function getTopAuthors(limit = 10) {
  const all = await getAuthorsWithCounts();
  return all
    .filter((a) => !GENERIC_AUTHOR.test(a.name.trim()))
    .sort((a, b) => Number(!!b.image) - Number(!!a.image) || b.count - a.count)
    .slice(0, limit);
}

// Langues des livres publiés (PDF), avec leur nombre de livres
export function getLanguagesWithCounts(): Promise<{ code: string; count: number }[]> {
  return memoAgg("languages", getLanguagesWithCountsRaw);
}

async function getLanguagesWithCountsRaw(): Promise<{ code: string; count: number }[]> {
  const rows = await prisma.book.groupBy({
    by: ["language"],
    where: { isPublished: true, mediaType: "PDF" },
    _count: { _all: true },
  });
  return rows
    .filter((r) => !!r.language)
    .map((r) => ({ code: r.language as string, count: r._count._all }));
}

/* ---------------------------------------------------------------------------
 * Catalogue public : recherche, filtres et pagination CÔTÉ SERVEUR.
 * (Avant : les ~10 000 livres étaient envoyés au navigateur, 3,7 Mo de HTML, et
 * Google ne voyait que les 24 premiers.)
 * ------------------------------------------------------------------------- */

export const CATALOGUE_PAGE_SIZE = 24;
export type CatalogueSort = "relevance" | "az" | "author" | "newest";

export interface CatalogueParams {
  q?: string;
  categories?: string[]; // slugs
  languages?: string[]; // codes
  audio?: boolean;
  sort?: CatalogueSort;
  page?: number;
  /** Langue de l'interface : ses livres passent en premier (tri par popularité, sans filtre de langue). */
  locale?: string;
}

const hasAudioWhere: Prisma.BookWhereInput = {
  OR: [{ mediaType: "AUDIO" }, { audioSourceId: { not: null } }, { audioTracks: { not: null } }],
};

const catalogueSelect = {
  slug: true,
  title: true,
  author: true,
  coverImage: true,
  language: true,
  mediaType: true,
  audioSourceId: true,
  categories: { select: { category: { select: { name: true, slug: true } } } },
} satisfies Prisma.BookSelect;

export async function searchCatalogue(params: CatalogueParams) {
  const { q = "", categories = [], languages = [], audio = false, sort = "relevance" } = params;
  const and: Prisma.BookWhereInput[] = [{ isPublished: true }];
  const term = q.trim();
  if (term) {
    and.push({
      OR: [
        // Titre ou auteur, avec ou sans accents
        { id: { in: await accentInsensitiveIds(term) } },
        { categories: { some: { category: { name: { contains: term, mode: "insensitive" } } } } },
      ],
    });
  }
  if (categories.length) and.push({ categories: { some: { category: { slug: { in: categories } } } } });
  if (languages.length) and.push({ language: { in: languages } });
  if (audio) and.push(hasAudioWhere);
  const where: Prisma.BookWhereInput = { AND: and };

  const orderBy: Prisma.BookOrderByWithRelationInput[] =
    sort === "az"
      ? [{ title: "asc" }]
      : sort === "author"
        ? [{ author: "asc" }, { title: "asc" }]
        : sort === "newest"
          ? [{ createdAt: "desc" }]
          : [{ popularity: "desc" }, { downloadCount: "desc" }, { viewCount: "desc" }, { id: "asc" }];

  const total = await prisma.book.count({ where });
  const totalPages = Math.max(1, Math.ceil(total / CATALOGUE_PAGE_SIZE));
  const page = Math.min(Math.max(1, params.page ?? 1), totalPages);
  const skip = (page - 1) * CATALOGUE_PAGE_SIZE;
  const find = (w: Prisma.BookWhereInput, from: number, take: number) =>
    prisma.book.findMany({ where: w, select: catalogueSelect, orderBy, skip: from, take });

  if (sort !== "relevance" || languages.length || !params.locale) {
    return { books: await find(where, skip, CATALOGUE_PAGE_SIZE), total, page, totalPages };
  }
  // D'abord les livres dans la langue de l'interface, puis les autres : deux listes
  // mises bout à bout pour que la pagination reste juste.
  const own: Prisma.BookWhereInput = { AND: [where, { language: params.locale }] };
  const ownTotal = await prisma.book.count({ where: own });
  const books = skip < ownTotal ? await find(own, skip, CATALOGUE_PAGE_SIZE) : [];
  if (books.length < CATALOGUE_PAGE_SIZE) {
    const others: Prisma.BookWhereInput = { AND: [where, { NOT: { language: params.locale } }] };
    books.push(...(await find(others, Math.max(0, skip - ownTotal), CATALOGUE_PAGE_SIZE - books.length)));
  }
  return { books, total, page, totalPages };
}

/** Compteurs des filtres (sur tout le catalogue publié). */
export async function getCatalogueFacets() {
  const [langRows, cats, audioCount] = await Promise.all([
    prisma.book.groupBy({
      by: ["language"],
      where: { isPublished: true },
      _count: { _all: true },
    }),
    prisma.category.findMany({
      where: { type: "BOOK" },
      orderBy: { name: "asc" },
      select: {
        name: true,
        slug: true,
        _count: { select: { books: { where: { book: { isPublished: true } } } } },
      },
    }),
    prisma.book.count({ where: { isPublished: true, ...hasAudioWhere } }),
  ]);
  return {
    languages: langRows
      .filter((r) => r.language)
      .map((r) => ({ code: r.language, count: (r._count as { _all: number })._all })),
    categories: cats.map((c) => ({ name: c.name, slug: c.slug, count: c._count.books })),
    audioCount,
  };
}
