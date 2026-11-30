import { NextResponse } from "next/server";
import { getUserSession } from "@/lib/user-server";
import prisma from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX = 50;

interface IncomingEntry {
  slug: string;
  page: number;
  total: number;
  at: number;
}

function parseEntries(raw: unknown): IncomingEntry[] | null {
  if (!Array.isArray(raw) || raw.length > MAX) return null;
  const out: IncomingEntry[] = [];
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

/** Lectures en cours de l'utilisateur connecté (le plus récent d'abord). */
export async function GET() {
  const session = await getUserSession();
  if (!session) return NextResponse.json({ authenticated: false }, { status: 401 });
  const rows = await prisma.readingProgress.findMany({
    where: { userId: session.sub, book: { isPublished: true } },
    orderBy: { readAt: "desc" },
    take: MAX,
    include: {
      book: { select: { slug: true, title: true, author: true, coverImage: true, language: true } },
    },
  });
  return NextResponse.json({
    entries: rows.map((r) => ({
      slug: r.book.slug,
      title: r.book.title,
      author: r.book.author,
      coverImage: r.book.coverImage,
      language: r.book.language,
      page: r.page,
      total: r.total,
      at: r.readAt.getTime(),
    })),
  });
}

/** Enregistre des positions { entries: [{ slug, page, total, at }] } ; la plus récente gagne. */
export async function POST(request: Request) {
  const session = await getUserSession();
  if (!session) return NextResponse.json({ authenticated: false }, { status: 401 });
  let body: { entries?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide" }, { status: 400 });
  }
  const entries = parseEntries(body.entries);
  if (!entries) return NextResponse.json({ error: "Entrées invalides" }, { status: 400 });
  if (entries.length === 0) return NextResponse.json({ saved: 0 });

  const books = await prisma.book.findMany({
    where: { slug: { in: entries.map((e) => e.slug) }, isPublished: true },
    select: { id: true, slug: true },
  });
  const idBySlug = new Map(books.map((b) => [b.slug, b.id]));
  const existing = await prisma.readingProgress.findMany({
    where: { userId: session.sub, bookId: { in: books.map((b) => b.id) } },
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
      where: { userId_bookId: { userId: session.sub, bookId } },
      create: { userId: session.sub, bookId, ...data },
      update: data,
    });
    readAtByBook.set(bookId, e.at);
    saved++;
  }
  return NextResponse.json({ saved });
}

/** Retire un livre des lectures en cours { slug }. */
export async function DELETE(request: Request) {
  const session = await getUserSession();
  if (!session) return NextResponse.json({ authenticated: false }, { status: 401 });
  let slug: unknown;
  try {
    slug = (await request.json())?.slug;
  } catch {
    /* corps absent */
  }
  if (typeof slug !== "string" || !slug) return NextResponse.json({ error: "slug requis" }, { status: 400 });
  await prisma.readingProgress.deleteMany({ where: { userId: session.sub, book: { slug } } });
  return NextResponse.json({ ok: true });
}
