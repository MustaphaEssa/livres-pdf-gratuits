import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import sharp from "sharp";
import prisma, { bySlug } from "@/lib/db";
import { formatAuthorName } from "@/lib/utils";
import { pinFormats, shortAuthor } from "@/lib/social-text";
import { renderSlide, slideCount } from "@/lib/tiktok";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Formats verticaux attendus par chaque réseau. Instagram refuse les images plus hautes
// que 4:5 : une couverture de livre doit donc être posée sur un fond au bon format.
const FORMATS: Record<string, { width: number; height: number }> = {
  instagram: { width: 1080, height: 1350 }, // 4:5
  pinterest: { width: 1000, height: 1500 }, // 2:3
  tiktok: { width: 1080, height: 1920 }, // 9:16
};

// Bandeau des épingles : dit ce qu'on obtient (une couverture seule ne le montre pas)
const BAND = 220;
const svgText = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function pinBand(width: number, french: boolean, formats: string, author: string): Buffer {
  const headline = french
    ? formats ? `${formats} GRATUIT` : "LIVRE GRATUIT"
    : formats ? `FREE ${formats}` : "FREE BOOK";
  const name = author.length > 44 ? `${author.slice(0, 43)}…` : author;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${BAND}">
<rect width="100%" height="100%" fill="#fca311"/>
<g font-family="DejaVu Sans, Arial, sans-serif" text-anchor="middle" fill="#14213d">
<text x="50%" y="105" font-size="66" font-weight="bold">${svgText(headline)}</text>
<text x="50%" y="172" font-size="38">${svgText(name)}</text>
</g></svg>`);
}

const notFound = () => new NextResponse("Introuvable", { status: 404 });

const jpeg = (image: Buffer) =>
  new NextResponse(new Uint8Array(image), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=86400",
      "X-Robots-Tag": "noindex",
    },
  });

async function loadCover(cover: string): Promise<Buffer> {
  if (/^https?:\/\//i.test(cover)) {
    const res = await fetch(cover, { signal: AbortSignal.timeout(15_000) });
    if (!res.ok) throw new Error(`couverture ${res.status}`);
    return Buffer.from(await res.arrayBuffer());
  }
  const publicDir = path.join(process.cwd(), "public");
  const file = path.resolve(publicDir, cover.replace(/^\/+/, ""));
  if (!file.startsWith(publicDir + path.sep)) throw new Error("hors de public");
  return readFile(file);
}

/** /social/<réseau>/<slug>.jpg : couverture d'un livre prête à publier (JPEG). */
export async function GET(request: Request, { params }: { params: Promise<{ network: string; file: string }> }) {
  const { network, file } = await params;
  const size = Object.hasOwn(FORMATS, network) ? FORMATS[network] : null;
  if (!size || !file.endsWith(".jpg")) return notFound();
  const book = await prisma.book.findFirst({
    where: { ...bySlug(file.slice(0, -4)), isPublished: true },
    select: {
      coverImage: true, author: true, language: true, pdfUrl: true, epubUrl: true,
      slug: true, title: true, description: true, descriptionSource: true,
      categories: { select: { category: { select: { name: true } } } },
    },
  });
  if (!book?.coverImage) return notFound();

  // ?slide=1 à 4 : image du carrousel TikTok
  const slide = Number(new URL(request.url).searchParams.get("slide") ?? 0);

  try {
    if (network === "tiktok" && slide) {
      const lang = book.language === "en" ? "en" : "fr";
      if (!Number.isInteger(slide) || slide < 1 || slide > slideCount(lang, book)) return notFound();
      return jpeg(await renderSlide(slide, lang, book, await loadCover(book.coverImage)));
    }
    const { width, height } = size;
    const band = network === "pinterest" ? BAND : 0;
    const cover = await sharp(await loadCover(book.coverImage))
      .resize({ width: Math.round(width * 0.82), height: Math.round((height - band) * 0.9), fit: "inside" })
      .toBuffer({ resolveWithObject: true });
    const image = await sharp({ create: { width, height, channels: 3, background: "#14213d" } })
      .composite([
        {
          input: cover.data,
          left: Math.round((width - cover.info.width) / 2),
          top: Math.round((height - band - cover.info.height) / 2),
        },
        // Bandeau (Pinterest) ou simple liseré aux couleurs du site
        band
          ? {
              input: pinBand(width, book.language === "fr", pinFormats(book), shortAuthor(formatAuthorName(book.author))),
              left: 0,
              top: height - band,
            }
          : { input: { create: { width, height: 14, channels: 3, background: "#fca311" } }, left: 0, top: height - 14 },
      ])
      .jpeg({ quality: 88 })
      .toBuffer();
    return jpeg(image);
  } catch (e) {
    console.error("image sociale:", file, e instanceof Error ? e.message : e);
    return notFound();
  }
}
