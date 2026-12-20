import { ipFromHeaders } from "@/lib/rate-limit";
import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { getBookBySlug, registerDownload } from "@/lib/books";
import { reportFileError } from "@/lib/file-errors";
import { getUserSession } from "@/lib/user-server";
import { slugify } from "@/lib/utils";
import { isBot } from "@/lib/bot";
import { shouldCountDownload } from "@/lib/view-throttle";
import { hasDownloadClick } from "@/lib/download-click";
import { isDownloadAbuse } from "@/lib/download-abuse";
import { countToday } from "@/lib/stats";
import { deviceFromUA } from "@/lib/device";

// Les requêtes HEAD (aperçus de liens, gestionnaires de téléchargement) ne
// doivent ni servir le fichier ni compter un téléchargement.
export function HEAD() {
  return new NextResponse(null, { status: 200, headers: { "Cache-Control": "no-store" } });
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  // Ignore les requêtes de préchargement (Next ou navigateur) : on ne sert pas
  // le PDF et on ne comptabilise pas un faux téléchargement.
  const h = request.headers;
  const isPrefetch =
    h.get("next-router-prefetch") === "1" ||
    h.get("purpose") === "prefetch" ||
    (h.get("sec-purpose") ?? "").includes("prefetch");
  if (isPrefetch) {
    return new NextResponse(null, { status: 204 });
  }

  const { slug } = await params;
  const book = await getBookBySlug(slug);

  if (!book || !book.pdfUrl) {
    return new NextResponse("Livre introuvable", { status: 404 });
  }

  // PDF local : lu avant tout comptage, un fichier absent n'est pas un téléchargement
  const external = /^https?:\/\//i.test(book.pdfUrl);
  let file: Buffer | null = null;
  if (!external) {
    try {
      file = await readFile(path.join(process.cwd(), "public", book.pdfUrl.replace(/^\/+/, "")));
    } catch (e) {
      console.error("Lecture du PDF impossible:", e);
      await reportFileError(book.id, "download", "missing");
      return new NextResponse("Le fichier PDF de ce livre est introuvable.", { status: 404 });
    }
  }

  // Comptabilise le téléchargement (compteur + journal), uniquement pour un
  // humain : pas les robots déclarés, pas les requêtes partielles (Range) envoyées
  // par les gestionnaires de téléchargement, seulement après un clic sur une page du
  // site (les robots déguisés appellent l'adresse directement), et une seule fois
  // par livre/IP/24 h. Le fichier est servi dans tous les cas.
  const ip = ipFromHeaders(h);
  const ipAddress = ip === "unknown" ? null : ip;
  const userAgent = h.get("user-agent");
  const range = h.get("range");
  const isPartial = !!range && !/^bytes=0-/.test(range);
  // IP + navigateur : deux personnes derrière la même IP (réseau mobile,
  // wifi public) restent comptées séparément si leurs appareils diffèrent.
  const visitor = `${ipAddress ?? "unknown"}|${userAgent ?? ""}`;
  if (!isBot(userAgent) && !isPartial) {
    if (!hasDownloadClick(h.get("cookie"), book.slug)) {
      // Compteur séparé des demandes écartées, pour suivre l'effet du filtre
      if (shouldCountDownload(book.id, `ignored|${visitor}`)) {
        await countToday("dl:ignored", deviceFromUA(userAgent));
      }
    } else if (shouldCountDownload(book.id, visitor)) {
      if (await isDownloadAbuse(ipAddress, book.id)) {
        // Aspirateur de catalogue (une IP, des dizaines de livres) : écarté comme les autres
        await countToday("dl:ignored", deviceFromUA(userAgent));
      } else {
        const session = await getUserSession();
        try {
          await registerDownload(book.id, {
            ipAddress,
            userAgent,
            userId: session?.sub ?? null,
          });
        } catch (e) {
          // On ne bloque pas le téléchargement si le comptage échoue
          console.error("registerDownload error:", e);
        }
      }
    }
  }

  // PDF externe -> simple redirection
  if (!file) {
    return NextResponse.redirect(book.pdfUrl);
  }

  // PDF local servi depuis /public en pièce jointe (téléchargement forcé)
  return new NextResponse(new Uint8Array(file), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${slugify(book.title)}.pdf"`,
      "Content-Length": String(file.length),
      "Cache-Control": "no-store",
    },
  });
}
