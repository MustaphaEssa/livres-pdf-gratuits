/**
 * Ajoute la fiche du « Discours de la servitude volontaire » (bac de français 2027).
 * Texte : édition Paul Bonnefon (Bossard, 1922), relue sur Wikisource, domaine public.
 *
 *   node scripts/add-la-boetie.mjs            # aperçu
 *   node scripts/add-la-boetie.mjs --apply    # crée la fiche
 *
 * Le PDF doit déjà être dans public/uploads/books. Ne touche pas à une fiche existante.
 */
import { PrismaClient } from "@prisma/client";
import { existsSync, statSync } from "node:fs";

const slug = "discours-de-la-servitude-volontaire-etienne-de-la-boetie";
const file = `public/uploads/books/${slug}.pdf`;
const cover = `/uploads/covers/${slug}.jpg`;
const description = `Comment des millions d'hommes peuvent-ils obéir à un seul, qui n'a « que deux yeux » et « que deux mains » ? La Boétie, l'ami de Montaigne, écrit ce texte très jeune, au XVIe siècle. Sa réponse étonne encore : le tyran n'a que la force que le peuple lui donne. « Soyez résolus de ne servir plus, et vous voilà libres. »

L'auteur cherche ensuite pourquoi les hommes ne le font pas. Il trouve trois raisons : l'habitude d'obéir, les jeux et les fêtes qui endorment le peuple, et une chaîne de complices qui profitent du pouvoir. Le Discours est au programme du bac de français 2027, avec le thème « Défendre et entretenir la liberté ».

Ce PDF de 19 pages contient le texte complet de l'édition de Paul Bonnefon (1922). L'orthographe est moderne, mais les mots restent ceux du XVIe siècle : « nourriture » veut dire éducation, et « franchise » veut dire liberté. Les notes de l'éditeur ne sont pas reprises. Un parcours de révision gratuit accompagne la lecture sur le site.`;

const prisma = new PrismaClient();
if (!existsSync(file)) throw new Error(`PDF absent : ${file}`);
if (await prisma.book.findUnique({ where: { slug } })) {
  console.log("La fiche existe déjà, rien à faire.");
} else {
  const author = await prisma.book.findFirst({ where: { author: { contains: "Montaigne" }, isPublished: true }, select: { categories: { select: { categoryId: true } } } });
  const data = {
    slug,
    title: "Discours de la servitude volontaire",
    author: "Étienne de La Boétie",
    authorSlug: "etienne-de-la-boetie",
    description,
    descriptionSource: "editorial",
    language: "fr",
    mediaType: "PDF",
    pdfUrl: `/uploads/books/${slug}.pdf`,
    pdfSize: statSync(file).size,
    pageCount: 19,
    publishedYear: 1576,
    coverImage: existsSync(`public${cover}`) ? cover : null,
    isPublished: true,
    // Mêmes catégories que les Essais de Montaigne
    categories: { create: (author?.categories ?? []).map(({ categoryId }) => ({ categoryId })) },
  };
  console.log(data);
  if (process.argv.includes("--apply")) console.log("Créée :", (await prisma.book.create({ data })).id);
  else console.log("Aperçu seulement (ajouter --apply).");
}
await prisma.$disconnect();
