/**
 * Propose un titre court (et une adresse courte) pour les livres aux titres très longs.
 *
 *   tsx scripts/short-titles.ts                  # essai à blanc : écrit short-titles.csv
 *   tsx scripts/short-titles.ts --apply          # enregistre shortTitle, slug et oldSlugs
 *   … --only=slug1,slug2                         # limite à ces livres
 *
 * Le titre complet n'est jamais modifié. Un titre court saisi à la main est conservé.
 */
import { PrismaClient } from "@prisma/client";
import { writeFileSync } from "fs";
import { shortSlug, shortTitle } from "../src/lib/short-title";
import { BOOK_TRANSLATIONS } from "../src/i18n/book-translations";

const prisma = new PrismaClient();
const APPLY = process.argv.includes("--apply");
const ONLY = process.argv.find((a) => a.startsWith("--only="))?.slice(7).split(",");

async function main() {
  // L'essai à blanc ne lit pas les nouvelles colonnes : il tourne aussi avant la mise à jour de la base
  const books = await prisma.book.findMany({
    select: { id: true, slug: true, title: true, author: true, viewCount: true },
    orderBy: [{ viewCount: "desc" }, { createdAt: "asc" }],
  });
  const manual = APPLY
    ? new Map((await prisma.book.findMany({ select: { id: true, shortTitle: true, oldSlugs: true } })).map((b) => [b.id, b]))
    : new Map<string, { shortTitle: string | null; oldSlugs: string[] }>();
  const taken = new Set([...books.map((b) => b.slug), ...[...manual.values()].flatMap((m) => m.oldSlugs)]);

  const rows: { id: string; slug: string; title: string; short: string; newSlug: string; views: number }[] = [];
  for (const b of books) {
    if (ONLY && !ONLY.includes(b.slug)) continue;
    if (manual.get(b.id)?.shortTitle) continue;
    const short = shortTitle(b.title, b.author);
    if (!short) continue;
    // Nouvelle adresse seulement si elle est nettement plus courte, et jamais pour les livres
    // dont des traductions sont rangées par adresse
    let newSlug = "";
    const wanted = shortSlug(short, b.author);
    if (wanted && !BOOK_TRANSLATIONS[b.slug] && wanted.length < b.slug.length - 5) {
      newSlug = wanted;
      for (let n = 2; taken.has(newSlug); n++) newSlug = `${wanted}-${n}`;
      taken.add(newSlug);
    }
    rows.push({ id: b.id, slug: b.slug, title: b.title, short, newSlug, views: b.viewCount });
  }

  const csv = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
  writeFileSync(
    "short-titles.csv",
    "\ufeffid;titre complet;titre court proposé;nouveau slug proposé;vues;ancien slug\n" +
      rows.map((r) => [r.id, r.title, r.short, r.newSlug, r.views, r.slug].map(csv).join(";")).join("\n") + "\n"
  );
  console.log(`${rows.length} titres courts proposés sur ${books.length} livres, ${rows.filter((r) => r.newSlug).length} nouvelles adresses.`);

  if (!APPLY) return console.log("Essai à blanc : rien n'est enregistré (short-titles.csv).");
  for (const r of rows) {
    await prisma.book.update({
      where: { id: r.id },
      data: {
        shortTitle: r.short,
        ...(r.newSlug ? { slug: r.newSlug, oldSlugs: { push: r.slug } } : {}),
      },
    });
  }
  console.log(`✅ ${rows.length} livres mis à jour.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
