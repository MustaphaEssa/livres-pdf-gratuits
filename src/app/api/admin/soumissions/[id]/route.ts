import { NextResponse } from "next/server";
import { adminPrisma as prisma } from "@/lib/db";
import { getSession } from "@/lib/auth-server";
import { parseSubmission, publishSubmission } from "@/lib/submission-server";
import { removeSubmissionFiles } from "@/lib/submission-files";
import { mailAuthor } from "@/lib/submission-mail";
import { isMailConfigured } from "@/lib/mailer";

export const runtime = "nodejs";

type Ctx = { params: Promise<{ id: string }> };

const error = (message: string, status = 400) => NextResponse.json({ error: message }, { status });

async function load({ params }: Ctx) {
  return prisma.submission.findUnique({
    where: { id: (await params).id },
    include: { book: { select: { id: true, slug: true } } },
  });
}

export async function GET(_request: Request, ctx: Ctx) {
  if (!(await getSession())) return error("Non autorisé", 401);
  const sub = await load(ctx);
  if (!sub) return error("Soumission introuvable", 404);
  const categories = await prisma.category.findMany({
    where: { type: "BOOK" },
    orderBy: { name: "asc" },
    select: { slug: true, name: true },
  });
  return NextResponse.json({ submission: sub, categories, mailConfigured: isMailConfigured() });
}

/** Correction des métadonnées avant publication. */
export async function PATCH(request: Request, ctx: Ctx) {
  if (!(await getSession())) return error("Non autorisé", 401);
  const sub = await load(ctx);
  if (!sub) return error("Soumission introuvable", 404);
  if (sub.bookId) return error("Déjà publiée : modifiez la fiche du livre");
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return error("Requête invalide");
  const parsed = await parseSubmission((name) => body[name]);
  if (!parsed.data) return error(`Champ invalide : ${parsed.field}`);
  if (parsed.data.type === "PDF" && !sub.pdfFile) return error("Aucun PDF n'a été envoyé avec cette soumission");
  await prisma.submission.update({ where: { id: sub.id }, data: parsed.data });
  return NextResponse.json({ ok: true });
}

/** Décision : examiner, accepter, refuser, publier. */
export async function POST(request: Request, ctx: Ctx) {
  if (!(await getSession())) return error("Non autorisé", 401);
  const sub = await load(ctx);
  if (!sub) return error("Soumission introuvable", 404);
  if (sub.bookId) return error("Cette soumission est déjà publiée");
  const body = (await request.json().catch(() => ({}))) as { action?: string; reason?: string };

  if (body.action === "publish") {
    try {
      const book = await publishSubmission(sub);
      if (!book) return error("La soumission a changé ou est refusée. Rechargez la page.", 409);
      const mailed = await mailAuthor(sub, "published", book.slug);
      return NextResponse.json({ ok: true, slug: book.slug, mailed });
    } catch (e) {
      console.error("Publication de soumission échouée:", e);
      return error("La publication a échoué (voir les journaux)", 500);
    }
  }

  const status = { review: "UNDER_REVIEW", approve: "APPROVED", reject: "REJECTED" }[body.action ?? ""];
  if (!status) return error("Action inconnue");
  const reason = String(body.reason ?? "").trim().slice(0, 1000);
  if (status === "REJECTED" && !reason) return error("Indiquez le motif du refus");

  const updated = await prisma.submission.update({
    where: { id: sub.id },
    data: { status, reviewedAt: new Date(), rejectionReason: status === "REJECTED" ? reason : null },
  });
  const mailed = status === "UNDER_REVIEW" ? undefined : await mailAuthor(updated, status === "APPROVED" ? "approved" : "rejected");
  return NextResponse.json({ ok: true, mailed });
}

/** Supprime la soumission et ses fichiers privés. Un livre déjà publié reste en ligne. */
export async function DELETE(_request: Request, ctx: Ctx) {
  if (!(await getSession())) return error("Non autorisé", 401);
  const sub = await load(ctx);
  if (!sub) return error("Soumission introuvable", 404);
  await prisma.submission.delete({ where: { id: sub.id } });
  await removeSubmissionFiles(sub.id);
  return NextResponse.json({ ok: true });
}
