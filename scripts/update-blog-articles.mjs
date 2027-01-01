/**
 * Met à jour des articles déjà en base (scripts/blog/updates-2027-01.mjs).
 *
 *   node scripts/update-blog-articles.mjs            # aperçu, rien n'est écrit
 *   node scripts/update-blog-articles.mjs --apply    # sauvegarde puis écrit
 *
 * S'arrête sans rien écrire si une image, un passage à remplacer ou un livre cité est introuvable.
 * Un article déjà à jour est ignoré.
 */
import { PrismaClient } from "@prisma/client";
import { existsSync, writeFileSync } from "node:fs";
import { updates } from "./blog/updates-2027-01.mjs";

const APPLY = process.argv.includes("--apply");
const prisma = new PrismaClient();
const posts = new Map((await prisma.post.findMany({ where: { slug: { in: updates.map((u) => u.slug) } } })).map((p) => [p.slug, p]));
const errors = [];
const plans = [];

for (const u of updates) {
  const post = posts.get(u.slug);
  if (!post) { errors.push(`${u.slug} : article introuvable`); continue; }
  const { slug, replace, ...data } = u;
  if (replace) {
    let content = post.content;
    for (const [from, to] of replace) {
      if (content.includes(to)) continue;
      if (content.split(from).length !== 2) { errors.push(`${slug} : passage introuvable « ${from.slice(0, 60)}… »`); continue; }
      content = content.replace(from, () => to);
    }
    data.content = content;
  } else {
    const images = post.content.match(/^!\[.*$/gm) ?? [];
    const credit = post.content.trim().split("\n").at(-1);
    if (!credit.startsWith("*Image de couverture")) errors.push(`${slug} : crédit de couverture introuvable`);
    data.content = u.content
      .replace(/\{\{image:(\d+)\}\}/g, (_, n) => images[n - 1] ?? (errors.push(`${slug} : image ${n} introuvable`), ""))
      .replace("{{credit}}", () => credit);
  }
  for (const [, book] of data.content.matchAll(/\]\(\/livre\/([a-z0-9-]+)\)/g)) {
    if (!(await prisma.book.findFirst({ where: { OR: [{ slug: book }, { oldSlugs: { has: book } }] }, select: { id: true } }))) errors.push(`${slug} : livre absent ${book}`);
  }
  const changed = Object.keys(data).filter((k) => data[k] !== post[k]);
  console.log(`${slug} : ${changed.length ? changed.join(", ") : "déjà à jour"} (${post.content.length} → ${data.content.length} caractères)`);
  if (changed.length) plans.push({ id: post.id, data });
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else if (!APPLY) {
  console.log("Aperçu : rien n'a été modifié.");
} else if (plans.length) {
  const backup = `${existsSync("/home/vcp") ? "/home/vcp" : "."}/blog-backup-2027-01.json`;
  if (!existsSync(backup)) writeFileSync(backup, JSON.stringify([...posts.values()], null, 2));
  await prisma.$transaction(plans.map(({ id, data }) => prisma.post.update({ where: { id }, data })));
  console.log(`${plans.length} articles mis à jour. Sauvegarde : ${backup}`);
}
await prisma.$disconnect();
