import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getUserSession } from "@/lib/user-server";
import { isBot } from "@/lib/bot";
import { deviceFromUA, osFromUA } from "@/lib/device";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { utcToday, visitorHash } from "@/lib/stats";
import { isLocale } from "@/i18n/config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Le lecteur envoie un signal toutes les 30 s : plafonds par signal
const MAX_SECONDS = 120;
const MAX_PAGES = 200;

const int = (v: unknown, min: number, max: number) =>
  Number.isInteger(v) ? Math.min(max, Math.max(min, v as number)) : null;

/**
 * Signal de lecture en ligne { slug, page, total, pages, seconds, locale, touch } :
 * pages = nouvelles pages consultées, seconds = temps actif depuis le signal précédent.
 * Alimente les statistiques de lecture, y compris pour les lecteurs non connectés.
 */
export async function POST(request: Request) {
  const userAgent = request.headers.get("user-agent") ?? "";
  const isApp = deviceFromUA(userAgent) === "app";
  // Les robots ne comptent pas (réponse vide : rien à leur apprendre)
  if (!isApp && isBot(userAgent)) return new NextResponse(null, { status: 204 });

  const ip = clientIp(request);
  if (!rateLimit(`read-ping:${ip}`, 600, 10 * 60 * 1000).ok) return new NextResponse(null, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(await request.text());
  } catch {
    return new NextResponse(null, { status: 400 });
  }
  const slug = typeof body?.slug === "string" && body.slug.length <= 300 ? body.slug : null;
  const total = int(body?.total, 0, 100000) ?? 0;
  const page = int(body?.page, 1, total || 100000); // jamais au-delà de la dernière page
  const pages = int(body?.pages, 0, MAX_PAGES) ?? 0;
  const seconds = int(body?.seconds, 0, MAX_SECONDS) ?? 0;
  if (!slug || page === null) return new NextResponse(null, { status: 400 });

  const book = await prisma.book.findFirst({ where: { slug, isPublished: true }, select: { id: true } });
  if (!book) return new NextResponse(null, { status: 404 });

  const session = await getUserSession();
  const day = utcToday();
  const visitor = visitorHash(day, ip, userAgent);
  const where = { bookId_visitor_day: { bookId: book.id, visitor, day } };
  const now = new Date();

  try {
    const existing = await prisma.readingSession.findUnique({ where, select: { maxPage: true } });
    await prisma.readingSession.upsert({
      where,
      create: {
        bookId: book.id,
        visitor,
        day,
        userId: session?.sub ?? null,
        device: deviceFromUA(userAgent, body.touch === true),
        os: osFromUA(userAgent, body.touch === true),
        language: typeof body.locale === "string" && isLocale(body.locale) ? body.locale : null,
        pagesRead: pages,
        maxPage: page,
        total,
        seconds,
      },
      update: {
        ...(session ? { userId: session.sub } : {}),
        pagesRead: { increment: pages },
        seconds: { increment: seconds },
        maxPage: Math.max(existing?.maxPage ?? 1, page),
        total,
        lastSeenAt: now,
      },
    });
  } catch (e) {
    // Deux signaux simultanés à la création : le suivant passera
    console.error("reading ping error:", e);
  }
  return new NextResponse(null, { status: 204 });
}
