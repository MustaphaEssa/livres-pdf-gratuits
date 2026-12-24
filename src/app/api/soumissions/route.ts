import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import { adminPrisma as prisma } from "@/lib/db";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { getUserSession } from "@/lib/user-server";
import { getLocale } from "@/i18n/server";
import { isLocale } from "@/i18n/config";
import { formToken, isSameOrigin, isValidFormToken, parseSubmission } from "@/lib/submission-server";
import { inspectPdf, pdfMaxMb, prepareCover, removeSubmissionFiles, storeSubmissionFile } from "@/lib/submission-files";
import { mailAdmin, mailAuthor } from "@/lib/submission-mail";
import { COVER_MAX_MB } from "@/lib/submissions";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PER_DAY = 5; // par adresse IP et par email
const MAX_WAITING = 200; // protège le disque en cas d'attaque distribuée

const fail = (code: string, status = 400, field?: string) => NextResponse.json({ code, field }, { status });

/** Jeton anti-robot demandé par le formulaire à son affichage. */
export function GET() {
  return NextResponse.json({ token: formToken() }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return fail("spam", 403);
  const ip = clientIp(request);
  if (!rateLimit(`submit:${ip}`, 20, 60 * 60 * 1000).ok) return fail("rate", 429);

  const length = Number(request.headers.get("content-length"));
  if (length > (pdfMaxMb() + COVER_MAX_MB + 1) * 1024 * 1024) return fail("pdfSize", 413, "pdf");

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail("generic");
  }

  // Champ caché que seul un robot remplit
  if (form.get("company_url")) return fail("spam");
  if (!isValidFormToken(String(form.get("token") ?? ""))) return fail("spam");
  if (form.get("rights") !== "on" || form.get("distribution") !== "on") return fail("consent", 400, "rights");

  const parsed = await parseSubmission((name) => form.get(name));
  if (!parsed.data) return fail("field", 400, parsed.field);
  const data = parsed.data;

  const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const [recent, waiting, blocked] = await Promise.all([
    prisma.submission.count({ where: { createdAt: { gte: since }, OR: [{ ipAddress: ip }, { authorEmail: data.authorEmail }] } }),
    prisma.submission.count({ where: { status: { in: ["PENDING", "UNDER_REVIEW"] } } }),
    prisma.submitterBlock.findUnique({ where: { email: data.authorEmail } }),
  ]);
  if (blocked) return fail("blocked", 403);
  if (recent >= PER_DAY) return fail("rate", 429);
  if (waiting >= MAX_WAITING) return fail("full", 503);

  const coverInput = form.get("cover");
  if (!(coverInput instanceof File) || !coverInput.size) return fail("field", 400, "cover");
  const cover = await prepareCover(coverInput);
  if ("error" in cover) return fail(cover.error, 400, "cover");

  let pdf: Exclude<Awaited<ReturnType<typeof inspectPdf>>, { error: unknown }> | null = null;
  if (data.type === "PDF") {
    const pdfInput = form.get("pdf");
    if (!(pdfInput instanceof File) || !pdfInput.size) return fail("field", 400, "pdf");
    const result = await inspectPdf(pdfInput);
    if ("error" in result) return fail(result.error, 400, "pdf");
    pdf = result;
    const duplicate = await prisma.submission.findFirst({ where: { pdfHash: pdf.hash, status: { not: "REJECTED" } } });
    if (duplicate) return fail("duplicate", 409, "pdf");
  }

  const [session, locale] = [await getUserSession(), await getLocale()];
  const formLocale = String(form.get("locale") ?? "");
  const id = `sub${randomUUID().replace(/-/g, "")}`;
  try {
    const coverFile = await storeSubmissionFile(id, cover.data, ".webp");
    const pdfFile = pdf ? await storeSubmissionFile(id, pdf.data, ".pdf") : null;
    const submission = await prisma.submission.create({
      data: {
        id,
        ...data,
        coverFile,
        pdfFile,
        pdfSize: pdf?.data.length ?? null,
        pdfHash: pdf?.hash ?? null,
        pageCount: pdf?.pages ?? null,
        locale: isLocale(formLocale) ? formLocale : locale,
        userId: session?.sub ?? null,
        rightsConfirmedAt: new Date(),
        ipAddress: ip,
      },
    });
    void mailAuthor(submission, "received");
    void mailAdmin(submission);
    return NextResponse.json({ ok: true, id }, { status: 201 });
  } catch (e) {
    console.error("Soumission non enregistrée:", e);
    await removeSubmissionFiles(id);
    return fail("generic", 500);
  }
}
