import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import sharp from "sharp";
import prisma from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Formats verticaux attendus par chaque réseau. Instagram refuse les images plus hautes
// que 4:5 : une couverture de livre doit donc être posée sur un fond au bon format.
const FORMATS: Record<string, { width: number; height: number }> = {
  instagram: { width: 1080, height: 1350 }, // 4:5
  pinterest: { width: 1000, height: 1500 }, // 2:3
  tiktok: { width: 1080, height: 1920 }, // 9:16
};

const notFound = () => new NextResponse("Introuvable", { status: 404 });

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
export async function GET(_request: Request, { params }: { params: Promise<{ network: string; file: string }> }) {
  const { network, file } = await params;
  const size = Object.hasOwn(FORMATS, network) ? FORMATS[network] : null;
  if (!size || !file.endsWith(".jpg")) return notFound();
  const book = await prisma.book.findFirst({
    where: { slug: file.slice(0, -4), isPublished: true },
    select: { coverImage: true },
  });
  if (!book?.coverImage) return notFound();

  try {
    const { width, height } = size;
    const cover = await sharp(await loadCover(book.coverImage))
      .resize({ width: Math.round(width * 0.82), height: Math.round(height * 0.84), fit: "inside" })
      .toBuffer({ resolveWithObject: true });
    const image = await sharp({ create: { width, height, channels: 3, background: "#14213d" } })
      .composite([
        {
          input: cover.data,
          left: Math.round((width - cover.info.width) / 2),
          top: Math.round((height - cover.info.height) / 2),
        },
        // Liseré aux couleurs du site
        { input: { create: { width, height: 14, channels: 3, background: "#fca311" } }, left: 0, top: height - 14 },
      ])
      .jpeg({ quality: 88 })
      .toBuffer();
    return new NextResponse(new Uint8Array(image), {
      headers: {
        "Content-Type": "image/jpeg",
        "Cache-Control": "public, max-age=86400",
        "X-Robots-Tag": "noindex",
      },
    });
  } catch (e) {
    console.error("image sociale:", file, e instanceof Error ? e.message : e);
    return notFound();
  }
}
