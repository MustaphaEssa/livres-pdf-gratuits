/**
 * Ajoute les fiches des livres qui manquent pour les parcours de révision.
 *
 *   node scripts/add-study-books.mjs            # aperçu
 *   node scripts/add-study-books.mjs --apply    # crée les fiches
 *
 * Les PDF doivent déjà être dans public/uploads/books. Ne touche pas à une fiche existante.
 */
import { PrismaClient } from "@prisma/client";
import { existsSync, statSync } from "node:fs";

const BOOKS = [
  {
    // Texte : édition Paul Bonnefon (Bossard, 1922), relue sur Wikisource, domaine public.
    slug: "discours-de-la-servitude-volontaire-etienne-de-la-boetie",
    title: "Discours de la servitude volontaire",
    author: "Étienne de La Boétie",
    authorSlug: "etienne-de-la-boetie",
    language: "fr",
    pageCount: 19,
    publishedYear: 1576,
    sameCategoriesAs: { author: { contains: "Montaigne" } },
    description: `Comment des millions d'hommes peuvent-ils obéir à un seul, qui n'a « que deux yeux » et « que deux mains » ? La Boétie, l'ami de Montaigne, écrit ce texte très jeune, au XVIe siècle. Sa réponse étonne encore : le tyran n'a que la force que le peuple lui donne. « Soyez résolus de ne servir plus, et vous voilà libres. »

L'auteur cherche ensuite pourquoi les hommes ne le font pas. Il trouve trois raisons : l'habitude d'obéir, les jeux et les fêtes qui endorment le peuple, et une chaîne de complices qui profitent du pouvoir. Le Discours est au programme du bac de français 2027, avec le thème « Défendre et entretenir la liberté ».

Ce PDF de 19 pages contient le texte complet de l'édition de Paul Bonnefon (1922). L'orthographe est moderne, mais les mots restent ceux du XVIe siècle : « nourriture » veut dire éducation, et « franchise » veut dire liberté. Les notes de l'éditeur ne sont pas reprises. Un parcours de révision gratuit accompagne la lecture sur le site.`,
  },
  {
    // Texte : première édition (Revista de Occidente, 1928), Projet Gutenberg n° 72665. Auteur mort en 1936.
    slug: "romancero-gitano-federico-garcia-lorca",
    title: "Romancero gitano",
    author: "Federico García Lorca",
    authorSlug: "federico-garcia-lorca",
    language: "es",
    pageCount: 38,
    publishedYear: 1928,
    sameCategoriesAs: { author: { contains: "Leopardi" } },
    description: `La luna entra en una fragua, baila ante un niño y se lo lleva de la mano por el cielo. Así empieza el Romancero gitano, el libro que hizo famoso a Federico García Lorca en 1928. Sus dieciocho poemas cuentan historias breves de amor, pena y muerte en una Andalucía de leyenda.

Aquí están el Romance sonámbulo, con su « Verde que te quiero verde », la pena de Soledad Montoya, la detención y la muerte de Antoñito el Camborio y la ciudad gitana destruida por la Guardia Civil. Lorca usa el romance, la forma más popular de la poesía española, y lo llena de imágenes nuevas.

Este PDF de 38 páginas reproduce el texto completo de la primera edición, con las dedicatorias. Cada poema empieza en una página nueva. La obra está en la lista de lecturas de la PAU 2027 de Cataluña, y el sitio ofrece un recorrido de estudio gratuito con test, citas y análisis.`,
  },
];

const prisma = new PrismaClient();
for (const { sameCategoriesAs, ...book } of BOOKS) {
  const file = `public/uploads/books/${book.slug}.pdf`;
  const cover = `/uploads/covers/${book.slug}.jpg`;
  if (!existsSync(file)) throw new Error(`PDF absent : ${file}`);
  if (await prisma.book.findUnique({ where: { slug: book.slug } })) {
    console.log(`${book.slug} : la fiche existe déjà.`);
    continue;
  }
  const model = await prisma.book.findFirst({
    where: { ...sameCategoriesAs, isPublished: true },
    select: { categories: { select: { categoryId: true } } },
  });
  const data = {
    ...book,
    descriptionSource: "editorial",
    mediaType: "PDF",
    pdfUrl: `/uploads/books/${book.slug}.pdf`,
    pdfSize: statSync(file).size,
    coverImage: existsSync(`public${cover}`) ? cover : null,
    isPublished: true,
    categories: { create: (model?.categories ?? []).map(({ categoryId }) => ({ categoryId })) },
  };
  console.log(data);
  if (process.argv.includes("--apply")) console.log("Créée :", (await prisma.book.create({ data })).id);
}
if (!process.argv.includes("--apply")) console.log("Aperçu seulement (ajouter --apply).");
await prisma.$disconnect();
