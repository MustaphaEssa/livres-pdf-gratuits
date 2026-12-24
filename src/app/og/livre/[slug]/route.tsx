import prisma, { bySlug } from "@/lib/db";
import { ogCard, coverData } from "@/lib/og";
import { SITE_NAME } from "@/lib/site";
import { formatAuthorName } from "@/lib/utils";

export const runtime = "nodejs";

// Carte Open Graph 1200×630 d'un livre : couverture + titre + auteur.
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const book = await prisma.book.findFirst({
    where: bySlug(decodeURIComponent(slug)),
    select: { title: true, author: true, coverImage: true, mediaType: true, isPublished: true },
  });
  if (!book || !book.isPublished) return new Response("Not found", { status: 404 });

  const cover = book.coverImage ? await coverData(book.coverImage) : null;

  return ogCard({
    siteName: SITE_NAME,
    title: book.title,
    subtitle: formatAuthorName(book.author),
    badge: book.mediaType === "AUDIO" ? "Audio · Free" : "PDF · Free download",
    cover,
  });
}
