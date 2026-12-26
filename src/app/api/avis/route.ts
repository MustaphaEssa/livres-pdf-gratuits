import { NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/db";
import { getUserSession } from "@/lib/user-server";
import { recomputeBookRating } from "@/lib/books";
import { clientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";

// Liste des avis approuvés d'un livre : /api/avis?bookId=...
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const bookId = searchParams.get("bookId");
  if (!bookId) {
    return NextResponse.json({ error: "bookId requis" }, { status: 400 });
  }
  const reviews = await prisma.review.findMany({
    where: { bookId, isApproved: true },
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true, rating: true, comment: true, createdAt: true },
  });
  return NextResponse.json({ reviews });
}

const reviewSchema = z.object({
  bookId: z.string().min(1),
  rating: z.number().int().min(1).max(5),
  comment: z.string().trim().max(2000).optional(),
  name: z.string().trim().max(80).optional(),
  // Champ piège invisible : rempli → robot
  website: z.string().optional(),
});

/*
 * Anti-abus (en mémoire, process PM2 unique) :
 *  - 1 avis par livre et par adresse IP sur 24 h ; une note seule peut ensuite
 *    recevoir un commentaire, une fois : il complète le même avis ;
 *  - 5 avis par heure maximum par adresse IP.
 * Le navigateur mémorise aussi les livres déjà notés (encart de notation).
 */
const DAY = 24 * 3600 * 1000;
const HOUR = 3600 * 1000;
// ratingOnlyId : avis sans texte, encore ouvert à un commentaire
const byIpBook = new Map<string, { at: number; ratingOnlyId: string | null }>();
const byIp = new Map<string, number[]>();

function rateLimited(ip: string, bookId: string): boolean {
  const now = Date.now();
  const last = byIpBook.get(`${ip}|${bookId}`);
  if (last && now - last.at < DAY) return true;
  const recent = (byIp.get(ip) ?? []).filter((t) => now - t < HOUR);
  if (recent.length >= 5) return true;
  return false;
}

// Retire et renvoie la note seule laissée par cette adresse sur ce livre (24 h).
// Retirée avant l'écriture : deux envois simultanés ne la complètent pas deux fois.
function takeRatingOnly(ip: string, bookId: string): string | null {
  const last = byIpBook.get(`${ip}|${bookId}`);
  if (!last?.ratingOnlyId || Date.now() - last.at >= DAY) return null;
  const id = last.ratingOnlyId;
  last.ratingOnlyId = null;
  return id;
}

function remember(ip: string, bookId: string, ratingOnlyId: string | null) {
  const now = Date.now();
  byIpBook.set(`${ip}|${bookId}`, { at: now, ratingOnlyId });
  byIp.set(ip, [...(byIp.get(ip) ?? []).filter((t) => now - t < HOUR), now]);
  if (byIpBook.size > 50_000) byIpBook.clear(); // borne mémoire
}

// Dépose un avis (utilisateur connecté ou visiteur, nom facultatif)
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide" }, { status: 400 });
  }
  const parsed = reviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Données invalides" },
      { status: 400 }
    );
  }
  // Robot : on répond « ok » sans rien enregistrer
  if (parsed.data.website) return NextResponse.json({ ok: true, pending: false }, { status: 201 });

  const ip = clientIp(request);
  const comment = parsed.data.comment || null;

  // Commentaire après une note seule : on complète cet avis (pas de seconde note)
  const ratingOnlyId = comment ? takeRatingOnly(ip, parsed.data.bookId) : null;
  if (ratingOnlyId) {
    const session = await getUserSession();
    const isApproved = !!session;
    const { count } = await prisma.review.updateMany({
      where: { id: ratingOnlyId, comment: null },
      data: {
        name: session?.name || parsed.data.name?.trim() || null,
        email: session?.email ?? null,
        rating: parsed.data.rating,
        comment,
        isApproved,
      },
    });
    if (count > 0) {
      await recomputeBookRating(parsed.data.bookId);
      return NextResponse.json({ ok: true, pending: !isApproved }, { status: 201 });
    }
  }

  if (rateLimited(ip, parsed.data.bookId)) {
    return NextResponse.json({ error: "Vous avez déjà donné votre avis sur ce livre." }, { status: 429 });
  }

  const book = await prisma.book.findUnique({ where: { id: parsed.data.bookId }, select: { id: true } });
  if (!book) {
    return NextResponse.json({ error: "Livre introuvable" }, { status: 404 });
  }

  const session = await getUserSession();
  const name = session?.name || parsed.data.name?.trim() || null;
  // Note seule : publiée tout de suite. Texte d'un visiteur : validé dans l'admin (/admin/avis).
  const isApproved = !comment || !!session;

  const review = await prisma.review.create({
    data: {
      bookId: parsed.data.bookId,
      name,
      email: session?.email ?? null,
      rating: parsed.data.rating,
      comment,
      isApproved,
    },
  });
  remember(ip, parsed.data.bookId, comment ? null : review.id);

  if (isApproved) await recomputeBookRating(parsed.data.bookId);
  return NextResponse.json({ ok: true, pending: !isApproved }, { status: 201 });
}
