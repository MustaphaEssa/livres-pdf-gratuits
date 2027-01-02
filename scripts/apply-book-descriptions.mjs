/**
 * Applique un lot de descriptions éditoriales (scripts/book-descriptions/batch-XX.mjs).
 *
 *   node scripts/apply-book-descriptions.mjs batch-01            # aperçu
 *   node scripts/apply-book-descriptions.mjs batch-01 --apply    # applique
 *
 * - Sauvegarde l'ancienne description et sa source dans
 *   /home/vcp/desc-backup-<lot>.json (ou ./desc-backup-<lot>.json) avant toute écriture.
 * - descriptionSource = « editorial » (+ « |<URL Wikipédia> » si un résumé Wikipédia
 *   existait, pour que le calcul de popularité garde ses vues) : fetch-book-summaries et
 *   reject-bad-summaries ignorent ces fiches, aucun lien d'attribution n'est affiché.
 * - `wrongWiki: true` sur une fiche : l'article Wikipédia lié n'était pas le bon. Le lien est
 *   oublié et ses visites sont retirées du score de popularité (même formule que
 *   compute-popularity.mjs pour un livre sans article).
 * - `title` sur une fiche : corrige aussi le titre (faute de frappe) ; l'adresse ne change pas.
 */
import { PrismaClient } from "@prisma/client";
import { writeFileSync, existsSync } from "node:fs";

const batch = process.argv[2];
const APPLY = process.argv.includes("--apply");
if (!batch || batch.startsWith("--")) {
  console.error("Usage : node scripts/apply-book-descriptions.mjs batch-01 [--apply]");
  process.exit(1);
}
const { descriptions } = await import(`./book-descriptions/${batch}.mjs`);
const prisma = new PrismaClient();

const books = await prisma.book.findMany({
  where: { slug: { in: descriptions.map((d) => d.slug) } },
  select: { id: true, slug: true, title: true, description: true, descriptionSource: true, popularity: true, popularityData: true, downloadCount: true },
});
const bySlug = new Map(books.map((b) => [b.slug, b]));
const missing = descriptions.filter((d) => !bySlug.has(d.slug)).map((d) => d.slug);
if (missing.length) console.warn("Fiches introuvables (ignorées) :", missing.join(", "));

const backupPath = existsSync("/home/vcp") ? `/home/vcp/desc-backup-${batch}.json` : `./desc-backup-${batch}.json`;
if (APPLY && !existsSync(backupPath)) {
  writeFileSync(
    backupPath,
    JSON.stringify(books.map(({ slug, title, description, descriptionSource, popularity, popularityData }) => ({ slug, title, description, descriptionSource, popularity, popularityData })), null, 2)
  );
  console.log(`Sauvegarde : ${backupPath}`);
}

// Maximums servant à recalculer le score des fiches `wrongWiki`
let max = null;
if (descriptions.some((d) => d.wrongWiki)) {
  const all = await prisma.book.findMany({ select: { popularityData: true, downloadCount: true } });
  max = { gut: 1, ia: 1, site: 1 };
  for (const b of all) {
    max.gut = Math.max(max.gut, b.popularityData?.gut ?? 0);
    max.ia = Math.max(max.ia, b.popularityData?.ia ?? 0);
    max.site = Math.max(max.site, b.downloadCount);
  }
}
const norm = (v, m) => Math.log10(1 + (v ?? 0)) / Math.log10(1 + m);
function withoutWiki(b) {
  const { wiki: _wiki, ...data } = b.popularityData ?? {};
  const score = 0.85 * Math.max(norm(data.gut, max.gut), norm(data.ia, max.ia)) + 0.05 * norm(b.downloadCount, max.site);
  return { popularityData: data, popularity: Math.round(score * 10000) / 10000 };
}

let n = 0;
for (const d of descriptions) {
  const b = bySlug.get(d.slug);
  if (!b) continue;
  const wiki = d.wrongWiki ? null : b.descriptionSource?.match(/https?:\/\/\S+/)?.[0];
  const score = d.wrongWiki ? withoutWiki(b) : {};
  const source = wiki ? `editorial|${wiki}` : "editorial";
  console.log(`${APPLY ? "✓" : "→"} ${b.title.slice(0, 60)}  (${d.text.split(/\s+/).length} mots)${d.wrongWiki ? `  popularité ${b.popularity} → ${score.popularity}` : ""}${d.title && d.title !== b.title ? `  titre → ${d.title}` : ""}`);
  if (APPLY) await prisma.book.update({ where: { id: b.id }, data: { description: d.text.trim(), descriptionSource: source, ...(d.title ? { title: d.title } : {}), ...score } });
  n++;
}
console.log(`${n} description(s) ${APPLY ? "appliquée(s)" : "à appliquer (aperçu)"}.`);
await prisma.$disconnect();
