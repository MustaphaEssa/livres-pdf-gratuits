import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { bad, getMobileUser, listSelect, readableWhere, serializeBook } from "@/lib/mobile";
import { MAX_READINGS, deleteReading, parseReadings, saveReadings } from "@/lib/reading-sync";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Lectures en cours de l'utilisateur de l'app (mêmes données que /api/lecture sur le site),
// limitées aux livres que l'app a le droit d'afficher.
export async function GET(request: Request) {
  const user = await getMobileUser(request);
  if (!user) return bad("Connexion requise", 401);
  const rows = await prisma.readingProgress.findMany({
    where: { userId: user.sub, book: readableWhere },
    orderBy: { readAt: "desc" },
    take: MAX_READINGS,
    select: { page: true, total: true, readAt: true, book: { select: listSelect } },
  });
  return NextResponse.json({
    entries: rows.map((r) => ({
      book: serializeBook(r.book),
      page: r.page,
      total: r.total,
      at: r.readAt.getTime(),
    })),
  });
}

// Enregistre des positions { entries: [{ slug, page, total, at }] } ; la plus récente gagne.
export async function POST(request: Request) {
  const user = await getMobileUser(request);
  if (!user) return bad("Connexion requise", 401);
  let body: { entries?: unknown };
  try {
    body = await request.json();
  } catch {
    return bad("Requête invalide");
  }
  const entries = parseReadings(body?.entries);
  if (!entries) return bad("Entrées invalides");
  return NextResponse.json({ saved: await saveReadings(user.sub, entries, readableWhere) });
}

// Retire un livre des lectures en cours { slug }
export async function DELETE(request: Request) {
  const user = await getMobileUser(request);
  if (!user) return bad("Connexion requise", 401);
  let slug: unknown;
  try {
    slug = (await request.json())?.slug;
  } catch {
    /* corps absent */
  }
  if (typeof slug !== "string" || !slug) return bad("slug requis");
  await deleteReading(user.sub, slug);
  return NextResponse.json({ ok: true });
}
