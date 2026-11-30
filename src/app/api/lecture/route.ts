import { NextResponse } from "next/server";
import { getUserSession } from "@/lib/user-server";
import prisma from "@/lib/db";
import { MAX_READINGS, deleteReading, parseReadings, saveReadings } from "@/lib/reading-sync";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Lectures en cours de l'utilisateur connecté (le plus récent d'abord). */
export async function GET() {
  const session = await getUserSession();
  if (!session) return NextResponse.json({ authenticated: false }, { status: 401 });
  const rows = await prisma.readingProgress.findMany({
    where: { userId: session.sub, book: { isPublished: true } },
    orderBy: { readAt: "desc" },
    take: MAX_READINGS,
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
  const entries = parseReadings(body.entries);
  if (!entries) return NextResponse.json({ error: "Entrées invalides" }, { status: 400 });
  return NextResponse.json({ saved: await saveReadings(session.sub, entries, { isPublished: true }) });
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
  await deleteReading(session.sub, slug);
  return NextResponse.json({ ok: true });
}
