import { NextResponse } from "next/server";
import prisma, { bySlug } from "@/lib/db";
import { registerDownload } from "@/lib/books";
import { bad, getMobileUser, readableWhere } from "@/lib/mobile";
import { clientIp, rateLimit } from "@/lib/rate-limit";
export const runtime = "nodejs";

// L'app appelle cette route une fois le livre téléchargé : sert uniquement aux statistiques.
export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const ip = clientIp(request);
  const rl = rateLimit(`mobile-dl:${ip}`, 300,60 * 60 * 1000);
  if (!rl.ok) return bad("Trop de requêtes", 429);

  const { slug } = await params;
  const book = await prisma.book.findFirst({
    where: { AND: [readableWhere, bySlug(slug)] },
    select: { id: true },
  });
  if (!book) return bad("Livre introuvable", 404);

  // Chaque téléchargement terminé dans l'app compte : l'app ne le signale
  // qu'une fois par livre enregistré sur le téléphone. Pas de dédoublonnage
  // par IP (sur réseau mobile, de nombreux utilisateurs partagent la même IP).
  const user = await getMobileUser(request);
  await registerDownload(book.id, {
    ipAddress: ip,
    userAgent: request.headers.get("user-agent"),
    userId: user?.sub ?? null,
  });
  return NextResponse.json({ ok: true });
}
