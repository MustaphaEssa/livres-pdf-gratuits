import { stat } from "fs/promises";
import { createReadStream } from "fs";
import { Readable } from "stream";
import path from "path";
import { NextResponse } from "next/server";
import { getBookBySlug } from "@/lib/books";
import { reportFileError } from "@/lib/file-errors";
import { SITE_URL } from "@/lib/site";

// Le PDF transmet ses signaux SEO à la fiche HTML du livre (rel=canonical en en-tête HTTP,
// reconnu par Google pour les fichiers non HTML) : c'est la fiche qui doit se classer.
const canonicalLink = (slug: string) => `<${SITE_URL}/livre/${encodeURIComponent(slug)}>; rel="canonical"`;

export const runtime = "nodejs";

/**
 * Sert le PDF d'un livre EN LIGNE (affichage dans le lecteur), même origine.
 *
 * - PDF externe (archive.org) : proxy côté serveur, avec passthrough des
 *   requêtes Range (chargement progressif de pdf.js). Indispensable car
 *   archive.org n'envoie pas d'en-tête CORS : le navigateur ne peut pas
 *   charger le PDF directement.
 * - PDF local (legacy) : lu depuis public/uploads, avec requêtes Range (pdf.js
 *   n'attend pas tout le fichier pour afficher la première page).
 *
 * Le téléchargement « forcé » reste géré par /livre/[slug]/telecharger.
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const book = await getBookBySlug(slug);
  if (!book || !book.pdfUrl) {
    return new NextResponse("Introuvable", { status: 404 });
  }

  // --- PDF externe : proxy avec support Range ---
  if (/^https?:\/\//i.test(book.pdfUrl)) {
    const range = request.headers.get("range");
    let upstream: Response;
    try {
      upstream = await fetch(book.pdfUrl, {
        headers: {
          ...(range ? { Range: range } : {}),
          "User-Agent": "livrespdfgratuits.com (reader-proxy)",
        },
        redirect: "follow",
      });
    } catch {
      await reportFileError(book.id, "read", "source");
      return new NextResponse("Source indisponible", { status: 502 });
    }
    if (!upstream.ok && upstream.status !== 206) {
      // 416 = plage demandée hors du fichier : le fichier lui-même va bien
      if (upstream.status !== 416) {
        await reportFileError(book.id, "read", upstream.status === 404 ? "missing" : "source");
      }
      return new NextResponse("Source indisponible", { status: 502 });
    }
    const headers = new Headers();
    headers.set("Content-Type", "application/pdf");
    headers.set("Content-Disposition", "inline");
    headers.set("Accept-Ranges", "bytes");
    headers.set("Cache-Control", "public, max-age=86400");
    headers.set("Link", canonicalLink(book.slug));
    const cl = upstream.headers.get("content-length");
    const cr = upstream.headers.get("content-range");
    if (cl) headers.set("Content-Length", cl);
    if (cr) headers.set("Content-Range", cr);
    return new NextResponse(upstream.body, { status: upstream.status, headers });
  }

  // --- PDF local (legacy) : requêtes Range servies depuis le disque ---
  try {
    const publicDir = path.join(process.cwd(), "public");
    const filePath = path.resolve(publicDir, book.pdfUrl.replace(/^\/+/, ""));
    if (!filePath.startsWith(publicDir + path.sep)) throw new Error("hors de public");
    const { size } = await stat(filePath);
    const headers = new Headers({
      "Content-Type": "application/pdf",
      "Content-Disposition": "inline",
      "Accept-Ranges": "bytes",
      "Cache-Control": "public, max-age=86400",
      Link: canonicalLink(book.slug),
    });
    const m = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("range")?.trim() ?? "");
    if (m && (m[1] || m[2])) {
      // « bytes=a-b », « bytes=a- » ou « bytes=-n » (n derniers octets)
      let start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
      let end = m[1] && m[2] ? Number(m[2]) : size - 1;
      end = Math.min(end, size - 1);
      if (start > end || start >= size) {
        return new NextResponse(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
      }
      start = Math.max(0, start);
      headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
      headers.set("Content-Length", String(end - start + 1));
      const body = Readable.toWeb(createReadStream(filePath, { start, end })) as ReadableStream;
      return new NextResponse(body, { status: 206, headers });
    }
    headers.set("Content-Length", String(size));
    const body = Readable.toWeb(createReadStream(filePath)) as ReadableStream;
    return new NextResponse(body, { status: 200, headers });
  } catch {
    await reportFileError(book.id, "read", "missing");
    return new NextResponse("Fichier introuvable", { status: 404 });
  }
}
