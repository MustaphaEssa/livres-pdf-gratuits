// Corrige des livres rangés à tort en « Biographies » (audit du 23/12/2026).
// Liste seulement, sans écrire ; ajouter --apply pour enregistrer.
import { PrismaClient } from "@prisma/client";

const FIX = {
  romans: [
    "les-miserables", "les-miserables-a-novel", "jean-valjean-an-adaptation-of-les-miserables",
    "notre-dame-de-paris", "the-hunchback-of-notre-dame-00hugo", "the-man-who-laughs", "the-laughing-man",
  ],
  poesie: [
    "les-contemplations", "les-chatiments", "the-poetry-of-victor-hugo", "translations-from-the-poems-of-victor-hugo",
  ],
};
const apply = process.argv.includes("--apply");
const prisma = new PrismaClient();
const bio = await prisma.category.findFirstOrThrow({ where: { slug: "biographies", type: "BOOK" } });

for (const [genre, slugs] of Object.entries(FIX)) {
  const target = await prisma.category.findFirstOrThrow({ where: { slug: genre, type: "BOOK" } });
  for (const slug of slugs) {
    const book = await prisma.book.findUnique({ where: { slug }, select: { id: true, title: true, categories: true } });
    if (!book?.categories.some((c) => c.categoryId === bio.id)) continue;
    console.log(`${apply ? "✔" : "·"} biographies → ${genre} : ${book.title}`);
    if (!apply) continue;
    await prisma.$transaction([
      prisma.bookCategory.deleteMany({ where: { bookId: book.id, categoryId: bio.id } }),
      ...(book.categories.some((c) => c.categoryId === target.id)
        ? []
        : [prisma.bookCategory.create({ data: { bookId: book.id, categoryId: target.id } })]),
    ]);
  }
}
await prisma.$disconnect();
