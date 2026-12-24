import "server-only";
import { createHash, randomUUID } from "crypto";
import { copyFile, mkdir, readFile, rm, stat, writeFile, constants } from "fs/promises";
import path from "path";
import sharp from "sharp";
import { COVER_MAX_MB } from "@/lib/submissions";

// Les fichiers des soumissions vivent HORS de public/ : ils ne sont lisibles que par
// l'administrateur et leur auteur, via /api/soumissions/[id]/fichier.
const ROOT = path.resolve(process.env.SUBMISSIONS_DIR || path.join(process.cwd(), "private-submissions"));

// 40 Mo + couverture : sous la limite de 50 Mo de nginx (client_max_body_size)
export const pdfMaxMb = () => Number(process.env.SUBMISSION_MAX_PDF_MB) || 40;

export type FileError = "coverType" | "coverSize" | "coverInvalid" | "pdfType" | "pdfSize" | "pdfInvalid" | "pdfActive";

export function submissionPath(id: string, file: string): string {
  return path.join(ROOT, path.basename(id), path.basename(file));
}

export async function removeSubmissionFiles(id: string): Promise<void> {
  await rm(path.join(ROOT, path.basename(id)), { recursive: true, force: true });
}

export async function removeSubmissionFile(id: string, file: string): Promise<void> {
  await rm(submissionPath(id, file), { force: true });
}

/**
 * Couverture : le format réel est lu dans le fichier (pas l'extension ni le type annoncé),
 * puis l'image est ré-encodée. Tout contenu caché et les métadonnées disparaissent.
 */
export async function prepareCover(file: File): Promise<{ data: Buffer } | { error: FileError }> {
  if (file.size > COVER_MAX_MB * 1024 * 1024) return { error: "coverSize" };
  try {
    const input = sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 40_000_000 });
    const meta = await input.metadata();
    if (!["jpeg", "png", "webp"].includes(meta.format ?? "")) return { error: "coverType" };
    if ((meta.width ?? 0) < 300 || (meta.height ?? 0) < 400) return { error: "coverInvalid" };
    const data = await input
      .rotate()
      .resize({ width: 1000, height: 1600, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 85 })
      .toBuffer();
    return { data };
  } catch {
    return { error: "coverInvalid" };
  }
}

/** PDF : signature, lecture complète de la structure, refus de tout contenu actif. */
export async function inspectPdf(
  file: File
): Promise<{ data: Buffer; pages: number; hash: string } | { error: FileError }> {
  if (file.size > pdfMaxMb() * 1024 * 1024) return { error: "pdfSize" };
  const data = Buffer.from(await file.arrayBuffer());
  if (data.subarray(0, 5).toString("latin1") !== "%PDF-") return { error: "pdfType" };
  // Objets non compressés (les compressés sont vus par pdf.js ci-dessous)
  if (/\/(JavaScript|Launch|EmbeddedFile)\b/.test(data.toString("latin1"))) return { error: "pdfActive" };

  try {
    const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
    // Copie : pdf.js s'approprie le tampon qu'on lui passe
    const task = pdfjs.getDocument({ data: new Uint8Array(data), isEvalSupported: false, useWorkerFetch: false });
    const doc = await task.promise;
    try {
      let active = !!(await doc.getJSActions()) || !!(await doc.getAttachments());
      for (let n = 1; !active && n <= doc.numPages; n++) {
        const page = await doc.getPage(n);
        active = !!(await page.getJSActions());
        page.cleanup();
      }
      if (active) return { error: "pdfActive" };
      return { data, pages: doc.numPages, hash: createHash("sha256").update(data).digest("hex") };
    } finally {
      await task.destroy();
    }
  } catch {
    // Corrompu, tronqué ou protégé par mot de passe
    return { error: "pdfInvalid" };
  }
}

/** Écrit un fichier dans le dossier privé ; renvoie son nom. */
export async function storeSubmissionFile(id: string, data: Buffer, ext: ".pdf" | ".webp"): Promise<string> {
  const name = `${randomUUID()}${ext}`;
  await mkdir(path.join(ROOT, id), { recursive: true });
  await writeFile(submissionPath(id, name), data);
  return name;
}

export async function readSubmissionFile(id: string, name: string): Promise<Buffer | null> {
  return readFile(submissionPath(id, name)).catch(() => null);
}

export async function submissionFileSize(id: string, name: string): Promise<number> {
  return (await stat(submissionPath(id, name))).size;
}

/** Copie un fichier approuvé dans public/uploads sans jamais écraser un fichier existant. */
export async function publishFile(id: string, name: string, publicRelative: string): Promise<void> {
  const target = path.join(process.cwd(), "public", publicRelative);
  await mkdir(path.dirname(target), { recursive: true });
  await copyFile(submissionPath(id, name), target, constants.COPYFILE_EXCL);
}
