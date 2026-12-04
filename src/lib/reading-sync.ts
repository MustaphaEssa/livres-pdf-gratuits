import type { Prisma } from "@prisma/client";
import prisma from "@/lib/db";

/** Règles communes aux API « lectures en cours » du site (/api/lecture) et de l'app (/api/mobile/reading). */

export const MAX_READINGS = 50;

export interface IncomingReading {
  slug: string;
  page: number;
  total: number;
  at: number;
}

export function parseReadings(raw: unknown): IncomingReading[] | null {
  if (!Array.isArray(raw) || raw.length > MAX_READINGS) return null;
  const out: IncomingReading[] = [];
  for (const e of raw) {
    if (!e || typeof e !== "object") return null;
    const { slug, page, total, at } = e as Record<string, unknown>;
    if (typeof slug !== "string" || !slug || slug.length > 300) return null;
    if (!Number.isInteger(page) || (page as number) < 1 || (page as number) > 100000) return null;
    const t = Number.isInteger(total) && (total as number) >= 0 ? (total as number) : 0;
    const now = Date.now();
    // Horodatage client : borné (pas dans le futur, pas avant 2020)
    const ts = typeof at === "number" && Number.isFinite(at) ? Math.min(at, now) : now;
    if (ts < 1577836800000) return null;
    out.push({ slug, page: page as number, total: Math.min(t, 100000), at: ts });
  }
  return out;
}

/**
 * Enregistre les positions des livres qui passent le filtre `where` ; la plus récente gagne.
 * Renvoie le nombre de positions écrites.
 */
export async function saveReadings(
  userId: string,
  entries: IncomingReading[],
  where: Prisma.BookWhereInput
): Promise<number> {
  if (entries.length === 0) return 0;
  const books = await prisma.book.findMany({
    where: { AND: [where, { slug: { in: entries.map((e) => e.slug) } }] },
    select: { id: true, slug: true },
  });
  const idBySlug = new Map(books.map((b) => [b.slug, b.id]));
  const existing = await prisma.readingProgress.findMany({
    where: { userId, bookId: { in: books.map((b) => b.id) } },
    select: { bookId: true, readAt: true },
  });
  const readAtByBook = new Map(existing.map((r) => [r.bookId, r.readAt.getTime()]));

  let saved = 0;
  for (const e of entries) {
    const bookId = idBySlug.get(e.slug);
    if (!bookId) continue;
    const prev = readAtByBook.get(bookId);
    if (prev !== undefined && prev >= e.at) continue; // position serveur plus récente
    const data = { page: e.page, total: e.total, readAt: new Date(e.at) };
    await prisma.readingProgress.upsert({
      where: { userId_bookId: { userId, bookId } },
      create: { userId, bookId, ...data },
      update: data,
    });
    readAtByBook.set(bookId, e.at);
    saved++;
  }
  return saved;
}

export async function deleteReading(userId: string, slug: string) {
  await prisma.readingProgress.deleteMany({ where: { userId, book: { slug } } });
}
