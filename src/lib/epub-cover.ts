import { inflateRawSync } from "zlib";
import path from "path";
import sharp from "sharp";

// Couverture haute résolution tirée d'un EPUB (un fichier ZIP). La « cover.medium » de
// Gutenberg ne fait qu'environ 200 px de large, trop peu pour les vignettes Google.

const MIN_WIDTH = 400;
const TARGET_WIDTH = 500;

/** Lecture minimale d'un ZIP : nom → contenu, d'après le répertoire central. */
function zipReader(zip: Buffer) {
  const end = zip.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  if (end < 0) return null;
  const entries = new Map<string, { method: number; size: number; offset: number }>();
  let p = zip.readUInt32LE(end + 16);
  for (let i = zip.readUInt16LE(end + 10); i > 0; i--) {
    const nameLen = zip.readUInt16LE(p + 28);
    entries.set(zip.toString("utf8", p + 46, p + 46 + nameLen), {
      method: zip.readUInt16LE(p + 10),
      size: zip.readUInt32LE(p + 20),
      offset: zip.readUInt32LE(p + 42),
    });
    p += 46 + nameLen + zip.readUInt16LE(p + 30) + zip.readUInt16LE(p + 32);
  }
  return {
    names: [...entries.keys()],
    read(name: string): Buffer | null {
      const e = entries.get(name);
      if (!e) return null;
      const start = e.offset + 30 + zip.readUInt16LE(e.offset + 26) + zip.readUInt16LE(e.offset + 28);
      const data = zip.subarray(start, start + e.size);
      return e.method === 8 ? inflateRawSync(data, { maxOutputLength: 20_000_000 }) : data;
    },
  };
}

/** Image de couverture déclarée dans le fichier OPF de l'EPUB. */
function declaredCover(epub: Buffer): Buffer | null {
  const zip = zipReader(epub);
  const opfName = zip?.names.find((n) => n.endsWith(".opf"));
  if (!zip || !opfName) return null;
  const opf = zip.read(opfName)?.toString("utf8") ?? "";
  const meta = opf.match(/<meta[^>]*name="cover"[^>]*content="([^"]+)"|<meta[^>]*content="([^"]+)"[^>]*name="cover"/);
  const id = meta?.[1] ?? meta?.[2];
  const item = (opf.match(/<item [^>]*>/g) ?? []).find(
    (t) => t.includes("cover-image") || (id && t.includes(`id="${id}"`))
  );
  const href = item?.match(/href="([^"]+)"/)?.[1];
  return href ? zip.read(path.posix.join(path.posix.dirname(opfName), decodeURIComponent(href))) : null;
}

/** JPEG de 500 px de large, ou null si l'EPUB n'a pas de couverture d'au moins 400 px. */
export async function epubCover(epub: Buffer): Promise<Buffer | null> {
  try {
    const img = declaredCover(epub);
    if (!img || ((await sharp(img).metadata()).width ?? 0) < MIN_WIDTH) return null;
    return await sharp(img)
      .flatten({ background: "#fff" })
      .resize({ width: TARGET_WIDTH, withoutEnlargement: true })
      .jpeg({ quality: 80, progressive: true, mozjpeg: true })
      .toBuffer();
  } catch {
    return null;
  }
}
