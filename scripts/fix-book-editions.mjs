/**
 * Corrige les fiches dont le titre ou le PDF ne correspondait pas au livre (01/01/2027).
 *
 *   node scripts/fix-book-editions.mjs            # aperçu, n'écrit rien
 *   node scripts/fix-book-editions.mjs --apply    # sauvegarde puis corrige
 *
 * - 7 livres dont un seul tome était en ligne reçoivent un PDF complet (les deux tomes).
 * - 5 titres qui annonçaient une autre œuvre, ou des œuvres absentes du PDF, sont corrigés.
 * - D'autres titres sont précisés : tomes isolés, traduction anglaise du Lys dans la vallée,
 *   Fleurs du mal dont le PDF n'est pas l'édition Van Bever annoncée.
 * - Nombre de pages : 20 fiches numérisées annonçaient 2 à 10 pages de trop.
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
  "la-reine-margot": { title: "La Reine Margot", pdf: "la-reine-margot-complet", epub: true, pageCount: 437 },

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
    pageCount: 52, title: "Ramuntcho, pièce en cinq actes", coverImage: "/uploads/covers/ramuntcho-piece-1908.jpg",
  },
  "don-quichotte-de-la-manche": { title: "Don Quichotte de la Manche, tome V (traduction de Florian)" },
  "le-vicomte-de-bragelonne-dumas": {
    title: "Le Vicomte de Bragelonne, tome IV (édition Calmann-Lévy)",
    coverImage: "/uploads/covers/le-vicomte-de-bragelonne-tome-iv-titre.jpg",
  },
  "genie-du-christianisme": { title: "Génie du christianisme, tome III", pageCount: 444 },
  // Le PDF ne contient que la première pièce
  "le-roi-s-amuse-lucrece-borgia": { title: "Le roi s'amuse" },
  "robinson-crusoe-i-ii": { title: "Robinson Crusoé, tome 1" },
  "robinson-crusoe-ii-ii": { title: "Robinson Crusoé, tome 2" },
  "de-l-allemagne-t-1": { title: "De l'Allemagne, tome 1" },
  "de-l-allemagne-t-2": { title: "De l'Allemagne, tome 2" },
  "honore-de-balzac-la-peau-de-chagrin": { title: "La Peau de chagrin" },
  "memoires-d-outre-tombe": { title: "Mémoires d'outre-tombe, tome I (édition Biré)" },
  "la-comedie-humaine-balzac": {
    title: "The Lily of the Valley", language: "en", publishedYear: 1897,
    coverImage: "/uploads/covers/the-lily-of-the-valley-1897.jpg",
  },
  "les-fleurs-du-mal-1857-1861-baudelaire": {
    title: "Les Fleurs du mal (préface d'Henry Frichet)", shortTitle: null,
    coverImage: "/uploads/covers/les-fleurs-du-mal-00baud-c.jpg",
  },

  // Nombre réel de pages du PDF
  "il-ne-faut-jurer-de-rien-musset": { pageCount: 68 },
  "le-mariage-de-figaro-beaumarchais": { pageCount: 352 },
  "la-fanfarlo": { pageCount: 100 },
  "le-spleen-de-paris-ou-les-cinquante-petits-poemes-en-prose-de-charles-baudelaire": { pageCount: 204 },
  "bel-ami-illus-de-ferdinand-bac-maupassant": { pageCount: 456 },
  "histoire-de-la-grandeur-et-de-la-decadence-de-cesar-birotteau": { pageCount: 392 },
  "la-cousine-bette-scenes-de-la-vie-parisienne": { pageCount: 586 },
  "la-rabouilleuse": { pageCount: 266 },
  "le-cousin-pons-balzac": { pageCount: 468 },
  "le-lys-dans-la-vallee": { pageCount: 486 },
  "les-chouans-une-passion-dans-le-desert": { pageCount: 478 },
  "britannicus-tragedie": { pageCount: 76 },
  "les-plaideurs-comedie": { pageCount: 138 },
  "les-reveries-du-promeneur-solitaire": { pageCount: 210 },
  "le-malade-imaginaire-comedie-en-trois-actes": { pageCount: 216 },
  "le-misanthrope-comedie-moliere": { pageCount: 236 },
  "de-l-amour": { pageCount: 408 },
  "la-princesse-de-babylone": { pageCount: 152 },
  "les-quatre-evangiles-fecondite": { pageCount: 770 },

  // Dernier chapitre (CXXI) ajouté depuis le Wikisource en portugais
  "esau-e-jacob": { title: "Esaú e Jacob", pdf: "esau-e-jacob-completo", epub: true, pageCount: 138 },
  // Page de titre de l'édition de 1759 (Wikimedia Commons, domaine public)
  "candide-ou-l-optimisme-voltaire": { coverImage: "/uploads/covers/candide-1759.jpg" },
  // Le PDF ne contient pas Marion de Lorme
  "hernani-marion-de-lorme": { title: "Hernani", shortTitle: null },
  // Édition Hetzel / May sans date (œuvre posthume, 1886) : « 1800 » était faux
  "theatre-en-liberte": { publishedYear: null },
};

const APPLY = process.argv.includes("--apply");
const prisma = new PrismaClient();
const file = (url) => `public${url}`;
const plan = [];
const errors = [];

// Ponctuation de catalogue restée à la fin des titres (« Han d'Islande; » → « Han d'Islande »)
for (const { slug, title } of await prisma.book.findMany({
  where: { isPublished: true, OR: [";", ":", ",", "/"].flatMap((c) => [{ title: { endsWith: c } }, { title: { endsWith: `${c} ` } }]) },
  select: { slug: true, title: true },
  orderBy: { slug: "asc" },
})) {
  BOOKS[slug] = { title: title.replace(/[\s;:,/]+$/, ""), ...BOOKS[slug] };
}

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
