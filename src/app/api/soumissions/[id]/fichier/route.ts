import { adminPrisma as prisma } from "@/lib/db";
import { getSession } from "@/lib/auth-server";
import { getUserSession } from "@/lib/user-server";
import { readSubmissionFile } from "@/lib/submission-files";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Fichier privé d'une soumission : administrateur ou auteur connecté uniquement. */
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const notFound = () => new Response("Not found", { status: 404 });
  const [admin, user] = await Promise.all([getSession(), getUserSession()]);
  if (!admin && !user) return notFound();

  const sub = await prisma.submission.findUnique({ where: { id: (await params).id } });
  if (!sub || (!admin && sub.userId !== user?.sub)) return notFound();

  const isPdf = new URL(request.url).searchParams.get("type") === "pdf";
  const name = isPdf ? sub.pdfFile : sub.coverFile;
  const data = name ? await readSubmissionFile(sub.id, name) : null;
  if (!data) return notFound();

  return new Response(new Uint8Array(data), {
    headers: {
      "Content-Type": isPdf ? "application/pdf" : "image/webp",
      "Content-Disposition": `inline; filename="${isPdf ? "livre.pdf" : "couverture.webp"}"`,
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nofollow",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
