import { NextResponse } from "next/server";
import { adminPrisma as prisma } from "@/lib/db";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { getUserSession } from "@/lib/user-server";
import { isSameOrigin, parseSubmission } from "@/lib/submission-server";
import {
  inspectPdf,
  prepareCover,
  removeSubmissionFile,
  removeSubmissionFiles,
  storeSubmissionFile,
} from "@/lib/submission-files";
import { isEditable } from "@/lib/submissions";

export const runtime = "nodejs";

const fail = (code: string, status = 400, field?: string) => NextResponse.json({ code, field }, { status });

type Ctx = { params: Promise<{ id: string }> };

async function ownEditable(request: Request, { params }: Ctx) {
  if (!isSameOrigin(request)) return null;
  const session = await getUserSession();
  if (!session) return null;
  const sub = await prisma.submission.findFirst({ where: { id: (await params).id, userId: session.sub } });
  return sub && isEditable(sub.status) ? sub : null;
}

/** L'auteur corrige sa soumission tant qu'elle n'est pas validée. */
export async function PATCH(request: Request, ctx: Ctx) {
  if (!rateLimit(`submit-edit:${clientIp(request)}`, 30, 60 * 60 * 1000).ok) return fail("rate", 429);
  const sub = await ownEditable(request, ctx);
  if (!sub) return fail("locked", 403);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail("generic");
  }
  const parsed = await parseSubmission((name) => form.get(name));
  if (!parsed.data) return fail("field", 400, parsed.field);
  const data = parsed.data;

  const files: { coverFile?: string; pdfFile?: string | null; pdfSize?: number | null; pdfHash?: string | null; pageCount?: number | null } = {};
  const coverInput = form.get("cover");
  const cover = coverInput instanceof File && coverInput.size ? await prepareCover(coverInput) : null;
  if (cover && "error" in cover) return fail(cover.error, 400, "cover");
  const pdfInput = form.get("pdf");
  const pdf = data.type === "PDF" && pdfInput instanceof File && pdfInput.size ? await inspectPdf(pdfInput) : null;
  if (pdf && "error" in pdf) return fail(pdf.error, 400, "pdf");
  if (data.type === "PDF" && !pdf && !sub.pdfFile) return fail("field", 400, "pdf");

  if (cover) files.coverFile = await storeSubmissionFile(sub.id, cover.data, ".webp");
  if (pdf) {
    files.pdfFile = await storeSubmissionFile(sub.id, pdf.data, ".pdf");
    Object.assign(files, { pdfSize: pdf.data.length, pdfHash: pdf.hash, pageCount: pdf.pages });
  } else if (data.type === "LINK") {
    Object.assign(files, { pdfFile: null, pdfSize: null, pdfHash: null, pageCount: null });
  }

  // Refuse si l'administrateur a tranché entre-temps
  const updated = await prisma.submission.updateMany({
    where: { id: sub.id, status: { in: ["PENDING", "UNDER_REVIEW"] } },
    data: { ...data, ...files },
  });
  if (!updated.count) {
    for (const f of [files.coverFile, files.pdfFile]) if (f) await removeSubmissionFile(sub.id, f);
    return fail("locked", 403);
  }
  if (files.coverFile) await removeSubmissionFile(sub.id, sub.coverFile);
  if (files.pdfFile !== undefined && sub.pdfFile) await removeSubmissionFile(sub.id, sub.pdfFile);
  return NextResponse.json({ ok: true });
}

/** L'auteur retire une soumission pas encore validée. */
export async function DELETE(request: Request, ctx: Ctx) {
  const sub = await ownEditable(request, ctx);
  if (!sub) return fail("locked", 403);
  await prisma.submission.delete({ where: { id: sub.id } });
  await removeSubmissionFiles(sub.id);
  return NextResponse.json({ ok: true });
}
