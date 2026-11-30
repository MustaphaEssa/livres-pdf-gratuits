import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { isBot } from "@/lib/bot";
import { reportFileError } from "@/lib/file-errors";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Le lecteur n'a pas pu ouvrir un PDF reçu : { slug } */
export async function POST(request: Request) {
  if (isBot(request.headers.get("user-agent"))) return new NextResponse(null, { status: 204 });
  if (!rateLimit(`broken-file:${clientIp(request)}`, 10, 60 * 60 * 1000).ok) {
    return new NextResponse(null, { status: 429 });
  }
  let slug: unknown;
  try {
    slug = JSON.parse(await request.text())?.slug;
  } catch {
    /* corps illisible */
  }
  if (typeof slug !== "string" || !slug || slug.length > 300) return new NextResponse(null, { status: 400 });
  const book = await prisma.book.findFirst({
    where: { slug, isPublished: true, pdfUrl: { not: null } },
    select: { id: true },
  });
  if (!book) return new NextResponse(null, { status: 404 });
  await reportFileError(book.id, "read", "corrupt");
  return new NextResponse(null, { status: 204 });
}
