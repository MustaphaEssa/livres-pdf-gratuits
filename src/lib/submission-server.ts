import "server-only";
import { createHmac, timingSafeEqual } from "crypto";
import { existsSync } from "fs";
import { rm } from "fs/promises";
import path from "path";
import { z } from "zod";
import type { Submission } from "@prisma/client";
import { adminPrisma as prisma } from "@/lib/db";
import { createBook, slugExists } from "@/lib/books";
import { isLangCode } from "@/lib/languages";
import { publishFile } from "@/lib/submission-files";
import { DESCRIPTION_MAX, DESCRIPTION_MIN } from "@/lib/submissions";
import { slugify } from "@/lib/utils";

// ---------- Validation des champs ----------

const httpUrl = z
  .string()
  .trim()
  .max(500)
  .refine((v) => {
    if (!v) return true;
    try {
      const u = new URL(v);
      return (u.protocol === "https:" || u.protocol === "http:") && u.hostname.includes(".") && !u.username;
    } catch {
      return false;
    }
  });

const text = (min: number, max: number) => z.string().trim().min(min).max(max);

export const submissionSchema = z
  .object({
    type: z.enum(["PDF", "LINK"]),
    title: text(2, 200),
    authorName: text(2, 120),
    publisherName: text(0, 120),
    description: text(DESCRIPTION_MIN, DESCRIPTION_MAX),
    categorySlug: text(1, 100),
    language: z.string().refine(isLangCode),
    publishedYear: z.string().trim().refine((v) => !v || (/^\d{4}$/.test(v) && +v >= 1000 && +v <= new Date().getFullYear() + 1)),
    authorEmail: z.string().trim().toLowerCase().max(200).email(),
    authorWebsite: httpUrl,
    externalUrl: httpUrl,
    purchaseUrl: httpUrl,
  })
  .refine((v) => v.type !== "LINK" || !!v.externalUrl, { path: ["externalUrl"] });

export const SUBMISSION_FIELDS = [
  "type", "title", "authorName", "publisherName", "description", "categorySlug",
  "language", "publishedYear", "authorEmail", "authorWebsite", "externalUrl", "purchaseUrl",
] as const;

/** Champs validés → colonnes de la base. Renvoie le nom du champ fautif sinon. */
export async function parseSubmission(get: (name: string) => unknown) {
  const raw = Object.fromEntries(SUBMISSION_FIELDS.map((f) => [f, String(get(f) ?? "")]));
  const parsed = submissionSchema.safeParse(raw);
  if (!parsed.success) return { field: String(parsed.error.issues[0]?.path[0] ?? "title") };
  const v = parsed.data;
  const category = await prisma.category.findFirst({ where: { slug: v.categorySlug, type: "BOOK" } });
  if (!category) return { field: "categorySlug" };
  return {
    data: {
      ...v,
      publisherName: v.publisherName || null,
      publishedYear: v.publishedYear ? Number(v.publishedYear) : null,
      authorWebsite: v.authorWebsite || null,
      externalUrl: v.type === "LINK" ? v.externalUrl : null,
      purchaseUrl: v.purchaseUrl || null,
    },
  };
}

// ---------- Anti-spam ----------

const sign = (value: string) =>
  createHmac("sha256", process.env.AUTH_SECRET ?? "").update(`submit:${value}`).digest("base64url");

/** Jeton posé dans la page : un envoi sans avoir chargé le formulaire est refusé. */
export function formToken(): string {
  const at = String(Date.now());
  return `${at}.${sign(at)}`;
}

export function isValidFormToken(token: string): boolean {
  const [at, mac] = token.split(".");
  if (!at || !mac) return false;
  const expected = Buffer.from(sign(at));
  const given = Buffer.from(mac);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return false;
  const age = Date.now() - Number(at);
  return age > 4000 && age < 24 * 60 * 60 * 1000;
}

/** Refuse les envois déclenchés depuis un autre site. */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "").split(",")[0].trim();
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

// ---------- Publication dans la bibliothèque ----------

async function freeSlug(sub: Submission): Promise<string> {
  const base = slugify(`${sub.title}`).slice(0, 80).replace(/-$/, "") || `livre-${sub.id.slice(-8)}`;
  for (let i = 1; ; i++) {
    const slug = i === 1 ? base : `${base}-${i}`;
    const taken = (await slugExists(slug)) || existsSync(path.join(process.cwd(), "public", "uploads", "books", `${slug}.pdf`));
    if (!taken) return slug;
  }
}

/** Crée le livre à partir de la soumission et la marque « publiée ». */
export async function publishSubmission(sub: Submission) {
  // Réservation atomique : deux clics ne créent pas deux livres
  const claimed = await prisma.submission.updateMany({
    // « PUBLISHED » exclu : un second clic arrivé avant la création du livre ne passe pas
    where: { id: sub.id, bookId: null, status: { notIn: ["REJECTED", "PUBLISHED"] } },
    data: { status: "PUBLISHED", reviewedAt: new Date() },
  });
  if (!claimed.count) return null;

  const copied: string[] = [];
  try {
    const slug = await freeSlug(sub);
    const coverImage = `/uploads/covers/${slug}-${Date.now()}.webp`;
    await publishFile(sub.id, sub.coverFile, coverImage);
    copied.push(coverImage);
    let pdfUrl: string | null = null;
    if (sub.type === "PDF" && sub.pdfFile) {
      pdfUrl = `/uploads/books/${slug}.pdf`;
      await publishFile(sub.id, sub.pdfFile, pdfUrl);
      copied.push(pdfUrl);
    }
    const book = await createBook({
      slug,
      title: sub.title,
      author: sub.authorName,
      publisher: sub.publisherName,
      description: sub.description,
      language: sub.language,
      publishedYear: sub.publishedYear,
      pageCount: sub.pageCount,
      pdfUrl,
      pdfSize: pdfUrl ? sub.pdfSize : null,
      coverImage,
      license: "author",
      externalUrl: sub.externalUrl,
      purchaseUrl: sub.purchaseUrl,
      categorySlug: sub.categorySlug,
      isPublished: true,
    });
    await prisma.submission.update({ where: { id: sub.id }, data: { bookId: book.id } });
    return book;
  } catch (e) {
    await Promise.all(copied.map((p) => rm(path.join(process.cwd(), "public", p), { force: true })));
    await prisma.submission.update({ where: { id: sub.id }, data: { status: sub.status } });
    throw e;
  }
}
