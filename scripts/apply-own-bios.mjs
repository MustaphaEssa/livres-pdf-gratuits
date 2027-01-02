/**
 * Enregistre dans Author.bio (français) et Author.bioI18n (autres langues) les présentations
 * écrites pour le site (src/content/own-bios.json). Sans crédit Wikipédia : cf. bio-source.tsx.
 *
 *   node scripts/apply-own-bios.mjs [auteur,auteur]            # aperçu
 *   node scripts/apply-own-bios.mjs [auteur,auteur] --apply    # applique, sauvegarde dans ~/bios-avant-<date>.json
 */
import { PrismaClient } from "@prisma/client";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const APPLY = process.argv.includes("--apply");
const only = process.argv.slice(2).find((a) => !a.startsWith("--"))?.split(",");
const own = JSON.parse(readFileSync(new URL("../src/content/own-bios.json", import.meta.url), "utf8"));
const prisma = new PrismaClient();
const before = [];
for (const [slug, texts] of Object.entries(own)) {
  if (only && !only.includes(slug)) continue;
  const a = await prisma.author.findUnique({ where: { slug }, select: { slug: true, bio: true, bioI18n: true } });
  if (!a) {
    console.log(`Auteur absent : ${slug}`);
    continue;
  }
  const { fr = a.bio, ...others } = texts;
  const data = { bio: fr, ...(Object.keys(others).length ? { bioI18n: { ...(a.bioI18n ?? {}), ...others } } : {}) };
  console.log(`${slug} : ${Object.keys(texts).join(", ")}${a.bio === fr ? " (français déjà en place)" : ""}`);
  before.push({ a, data });
}
if (APPLY && before.length) {
  writeFileSync(`${existsSync("/home/vcp") ? "/home/vcp" : "."}/bios-avant-${Date.now()}.json`, JSON.stringify(before.map((x) => x.a), null, 1));
  for (const { a, data } of before) await prisma.author.update({ where: { slug: a.slug }, data });
}
console.log(APPLY ? "Appliqué." : "Aperçu, rien n'a été écrit.");
await prisma.$disconnect();
