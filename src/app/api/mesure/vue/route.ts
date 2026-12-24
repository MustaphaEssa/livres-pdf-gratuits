import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { incrementViewCount } from "@/lib/books";
import { isBot } from "@/lib/bot";
import { deviceFromUA } from "@/lib/device";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { recordView } from "@/lib/stats";
import { shouldCountView } from "@/lib/view-throttle";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DAY = 24 * 60 * 60 * 1000;
// Vues comptées par IP et par 24 h. Large : les opérateurs mobiles font passer
// de nombreux lecteurs par une même IP.
const MAX_VIEWS_PER_IP = 100;

/**
 * Vue d'une fiche livre { slug, touch }, envoyée par la page une fois affichée :
 * les robots qui téléchargent seulement le HTML ne sont pas comptés.
 */
export async function POST(request: Request) {
  const ignored = () => new NextResponse(null, { status: 204 });
  const userAgent = request.headers.get("user-agent");
  if (isBot(userAgent)) return ignored();
  const ip = clientIp(request);
  if (!rateLimit(`view-ping:${ip}`, 300, 10 * 60 * 1000).ok) return new NextResponse(null, { status: 429 });

  let body: { slug?: unknown; touch?: unknown } | null = null;
  try {
    body = JSON.parse(await request.text());
  } catch {
    /* corps illisible */
  }
  const slug = body?.slug;
  if (typeof slug !== "string" || !slug || slug.length > 300) return new NextResponse(null, { status: 400 });

  const book = await prisma.book.findFirst({ where: { slug, isPublished: true }, select: { id: true } });
  if (!book) return new NextResponse(null, { status: 404 });

  if (!shouldCountView(book.id, ip)) return ignored();
  if (!rateLimit(`view-day:${ip}`, MAX_VIEWS_PER_IP, DAY).ok) return ignored();

  await Promise.all([
    incrementViewCount(book.id).catch((e) => console.error("incrementViewCount error:", e)),
    recordView(deviceFromUA(userAgent, body?.touch === true), userAgent),
  ]);
  return ignored();
}
