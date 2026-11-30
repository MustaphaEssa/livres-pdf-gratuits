/**
 * Cherche la photo + la bio de chaque auteur sur Wikipédia, télécharge l'image
 * dans public/uploads/authors/, et remplit la table Author.
 *
 * Seul un article qui parle bien de l'auteur est retenu (cf. src/lib/author-match.ts).
 * Si aucun article sûr n'est trouvé, la fiche existante n'est pas modifiée.
 *
 * Lancer :  ./node_modules/.bin/tsx scripts/fetch-author-images.ts
 * Options : --dry-run          affiche les articles retenus, n'écrit rien
 *           --slugs=a,b,c      ne traite que ces auteurs
 *
 * Relançable.
 */
import { PrismaClient, Prisma } from "@prisma/client";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { fetchAuthorProfile, fetchBioTranslations } from "../src/lib/author-bios";

const prisma = new PrismaClient();
const DIR = path.join(process.cwd(), "public", "uploads", "authors");
const UA = "livrespdfgratuits.com (contact@livrespdfgratuits.com)";
const DRY = process.argv.includes("--dry-run");
const SLUGS = process.argv.find((a) => a.startsWith("--slugs="))?.slice("--slugs=".length).split(",").filter(Boolean);

function formatAuthorName(raw: string): string {
  // Retire dates et annotations de catalogue, puis reformate "Nom, Prénom"
  let s = raw
    .replace(/\[.*?\]/g, "")
    .replace(/\d{3,4}\s*-\s*\d{0,4}/g, "")
    .replace(/[;,]\s*$/g, "")
    .trim();
  const parts = s.split(",").map((p) => p.trim()).filter(Boolean);
  if (parts.length === 2) return `${parts[1]} ${parts[0]}`;
  return (parts[0] || s || raw).trim();
}

// Extrait les années de naissance/décès du nom brut (ex: "...1802-1885")
function parseDates(raw: string): { birthYear: number | null; deathYear: number | null } {
  const m = raw.match(/(\d{3,4})\s*-\s*(\d{3,4})?/);
  if (!m) return { birthYear: null, deathYear: null };
  return { birthYear: Number(m[1]), deathYear: m[2] ? Number(m[2]) : null };
}

async function download(url: string, slug: string): Promise<string | null> {
  try {
    const res = await fetch(url, { headers: { "User-Agent": UA } });
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 500) return null;
    const ext = (url.match(/\.(jpe?g|png|webp)(?:$|\?)/i)?.[1] ?? "jpg")
      .toLowerCase()
      .replace("jpeg", "jpg");
    await mkdir(DIR, { recursive: true });
    // « -v2 » : nouveau nom, les navigateurs gardent l'ancien portrait 7 jours
    const file = `${slug}-v2.${ext}`;
    await writeFile(path.join(DIR, file), buf);
    return `/uploads/authors/${file}`;
  } catch {
    return null;
  }
}

async function main() {
  const rows = await prisma.book.groupBy({
    by: ["authorSlug", "author"],
    where: { authorSlug: SLUGS ? { in: SLUGS } : { not: null } },
  });
  const bySlug = new Map<string, string>();
  for (const r of rows) {
    if (r.authorSlug && !bySlug.has(r.authorSlug)) bySlug.set(r.authorSlug, r.author);
  }

  console.log(`${bySlug.size} auteurs à traiter${DRY ? " (simulation : rien n'est écrit)" : ""}\n`);
  let found = 0;
  let withImg = 0;
  for (const [slug, raw] of bySlug) {
    const name = formatAuthorName(raw);
    const { birthYear, deathYear } = parseDates(raw);
    const existing = await prisma.author.findUnique({ where: { slug }, select: { birthYear: true } });
    const knownBirth = birthYear ?? existing?.birthYear ?? null;
    await new Promise((r) => setTimeout(r, 300)); // politesse envers Wikipédia

    let profile;
    try {
      profile = await fetchAuthorProfile(name, knownBirth);
    } catch (e) {
      console.warn(`!! ${name} — ignoré (${e instanceof Error ? e.message : e})`);
      continue;
    }
    const source = profile.source;
    if (source) found++;
    console.log(`${source ? "✓ " : "— "}${name}${source ? ` → ${source.lang}:${source.title}` : " : aucun article sûr"}`);
    if (DRY) continue;

    const image = profile.imageUrl ? await download(profile.imageUrl, slug) : null;
    if (image) withImg++;
    const bioI18n = source ? await fetchBioTranslations(name, knownBirth, source).catch(() => null) : null;
    const data = {
      ...(profile.bio ? { bio: profile.bio } : {}),
      ...(bioI18n ? { bioI18n } : profile.bio ? { bioI18n: Prisma.DbNull } : {}),
      ...(image ? { image } : {}),
      ...(birthYear ? { birthYear } : {}),
      ...(deathYear ? { deathYear } : {}),
    };
    await prisma.author.upsert({
      where: { slug },
      update: { name, ...data },
      create: { slug, name, ...data },
    });
  }
  console.log(`\n✅ Terminé. ${bySlug.size} auteurs, ${found} avec un article sûr, ${withImg} photos enregistrées.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
