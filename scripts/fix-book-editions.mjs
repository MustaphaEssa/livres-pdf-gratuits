/**
 * Corrige les fiches dont le titre ou le PDF ne correspondait pas au livre (01/01/2027).
 *
 *   node scripts/fix-book-editions.mjs            # aperçu, n'écrit rien
 *   node scripts/fix-book-editions.mjs --apply    # sauvegarde puis corrige
 *
 * - 6 livres dont un seul tome était en ligne reçoivent un PDF complet (les deux tomes).
 * - 5 titres qui annonçaient une autre œuvre, ou des œuvres absentes du PDF, sont corrigés.
 * - Don Quichotte (Florian, 1802) : le titre dit maintenant qu'il s'agit du tome V.
 *
 * Les adresses des pages ne changent pas. Les fichiers doivent déjà être dans
 * public/uploads ; les anciens y restent. À lancer avant apply-book-descriptions.mjs
 * batch-16 et batch-17, dont les textes décrivent ces nouvelles éditions.
 */
import { PrismaClient } from "@prisma/client";
import { existsSync, statSync, writeFileSync } from "node:fs";

const BOOKS = {
  "le-collier-de-la-reine-mauoft": {
    title: "Le Collier de la reine", pdf: "le-collier-de-la-reine-complet", epub: true, pageCount: 586,
  },
  "le-magasin-d-antiquites": {
    title: "Le Magasin d'antiquités", pdf: "le-magasin-d-antiquites-complet", epub: true, pageCount: 405,
  },
  // Pas d'EPUB : ceux des deux tomes contiennent les gravures de Maximilien Vox (mort en 1974).
  "lucien-leuwen-stendhal": { pdf: "lucien-leuwen-complet", epub: false, pageCount: 263 },
  "vie-de-henri-brulard-stendhal": { pdf: "vie-de-henri-brulard-complet", epub: true, pageCount: 303 },
  // Fac-similés : pas d'EPUB complet (celui de Louis XIV ne contenait que le tome II).
  "le-siecle-de-louis-xiv": {
    title: "Le Siècle de Louis XIV", pdf: "le-siecle-de-louis-xiv-complet", epub: false, pageCount: 626,
  },
  "lettres-philosophiques-voltaire": { pdf: "lettres-philosophiques-complet", epub: false, pageCount: 612 },

  "pensees-philosophiques-diderot": {
    title: "Le Neveu de Rameau", shortTitle: null, publishedYear: null,
    coverImage: "/uploads/covers/le-neveu-de-rameau-c.jpg",
  },
  "la-fortune-des-rougon-la-curee": { title: "La Fortune des Rougon" },
  "la-comedie-humaine-of-honore-de-balzac": {
    title: "Balzac: A Memoir", author: "Katharine Prescott Wormeley",
    authorSlug: "katharine-prescott-wormeley", language: "en",
  },
  "la-maison-du-chat-qui-pelote-balzac-2": { title: "La Maison du chat-qui-pelote", shortTitle: null },
  ramuntcho: {
    title: "Ramuntcho, pièce en cinq actes", coverImage: "/uploads/covers/ramuntcho-piece-1908.jpg",
  },
  "don-quichotte-de-la-manche": { title: "Don Quichotte de la Manche, tome V (traduction de Florian)" },
};

const APPLY = process.argv.includes("--apply");
const prisma = new PrismaClient();
const file = (url) => `public${url}`;
const plan = [];
const errors = [];

for (const [slug, { pdf, epub, ...data }] of Object.entries(BOOKS)) {
  if (pdf) {
    data.pdfUrl = `/uploads/books/${pdf}.pdf`;
    data.epubUrl = epub ? `/uploads/books/${pdf}.epub` : null;
  }
  for (const url of [data.pdfUrl, data.epubUrl, data.coverImage].filter(Boolean)) {
    if (!existsSync(file(url))) errors.push(`fichier absent : ${url}`);
  }
  if (data.pdfUrl && existsSync(file(data.pdfUrl))) data.pdfSize = statSync(file(data.pdfUrl)).size;
  const before = await prisma.book.findUnique({
    where: { slug },
    select: {
      id: true, slug: true, title: true, shortTitle: true, author: true, authorSlug: true, language: true,
      publishedYear: true, pageCount: true, pdfUrl: true, pdfSize: true, epubUrl: true, coverImage: true,
    },
  });
  if (!before) { errors.push(`fiche introuvable : ${slug}`); continue; }
  console.log(`\n${slug}`);
  for (const [k, v] of Object.entries(data)) if (before[k] !== v) console.log(`  ${k} : ${before[k]} → ${v}`);
  plan.push({ before, data });
}

if (errors.length) console.error(`\n${errors.join("\n")}`);
if (APPLY && errors.length) {
  console.error("Rien n'a été modifié.");
  process.exitCode = 1;
} else if (APPLY) {
  const backup = `${existsSync("/home/vcp") ? "/home/vcp" : "."}/editions-backup-2027-01.json`;
  if (!existsSync(backup)) writeFileSync(backup, JSON.stringify(plan.map((p) => p.before), null, 2));
  await prisma.$transaction(plan.map((p) => prisma.book.update({ where: { id: p.before.id }, data: p.data })));
  console.log(`\n${plan.length} fiches corrigées. Sauvegarde : ${backup}`);
} else {
  console.log(`\nAperçu : ${plan.length} fiches, rien n'a été modifié.`);
}
await prisma.$disconnect();
