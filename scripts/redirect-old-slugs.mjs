// Anciennes adresses de fiches signalées en 404 par la Search Console (23 déc. 2026) :
// ajoute chaque ancien slug aux oldSlugs du livre équivalent encore en ligne.
// La fiche redirige alors en 301 (permanentRedirect), dans toutes les langues
// (/livre/x, /en/book/x, /de/buch/x…), puisque toutes passent par getBookBySlug.
// Idempotent. Usage : node --env-file=.env scripts/redirect-old-slugs.mjs [--dry-run]
import { PrismaClient } from "@prisma/client";

const p = new PrismaClient();
const DRY_RUN = process.argv.includes("--dry-run");

// ancien slug -> slug du livre en ligne
const MAP = {
  "madame-bovary-moeurs-de-province-cavec-une-preface-par-adolphe-gondry-gondry": "madame-bovary",
  "vingt-sept-poemes-des-fleurs-du-mal-illustres-par-rodin-9_r692": "vingt-sept-poemes-des-fleurs-du-mal-baudelaire",
  "le-faust": "le-faust-de-goethe-2",
  "les-precieuses-ridicules-comedie-nouv-ed-conforme-a-l-ed-originale-avec-les-variantes-une-notice-sur-la-piece-le-sommaire-de-voltaire-un-appendice-et-un-commentaire-historique-philologique-et-litteraire":
    "les-precieuses-ridicules",
  "les-desenchantees-roman-des-harems-turcs-contemporains-par-pierre-loti":
    "les-desenchantees-roman-des-harems-turcs-contemporains",
  "la-esmeralda": "marie-tudor-la-esmeralda",
  "la-tulipe-noire-mauoft": "la-tulipe-noire",
  "chatiments": "les-chatiments",
  "honore-de-balzac-eugenie-grandet-1833-fr": "eugenie-grandet-00balz",
  "napoleon-le-petit-par-victor-hugo": "napoleon-le-petit",
  "emile-ou-de-l-education-par-jean-jacques-rousseau": "emile-ou-de-l-education-rousseau",
  "la-faute-de-l-abbe-mouret-00zola": "la-faute-de-l-abbe-mouret",
  "le-siecle-de-louis-xiv-01volt": "le-siecle-de-louis-xiv",
  "legende-des-siecles-04hugo": "legende-des-siecles",
  "la-femme-de-trente-ans-lzgoog": "la-femme-de-trente-ans",
  "la-chartreuse-de-parme-engoog": "la-chartreuse-de-parme",
  "les-travailleurs-de-la-mer-par-victor-hugo": "les-travailleurs-de-la-mer",
  "les-fleurs-du-mal-par-charles-baudelaire": "les-fleurs-du-mal",
  "en-voyage-france-et-belgique-gouoft": "en-voyage-france-et-belgique",
  "manuel-de-la-meuse-histoire-de-montmedy-et-des-localites-meusiennes-de-l-ancien-": "manuel-de-la-meuse-jeantin",
  "manuel-de-la-meuse-histoire-de-montmedy-et-des-localites-meusiennes-de-l-ancien--euse3b": "manuel-de-la-meuse-jeantin",
  "le-bibliographe-moderne-courrier-international-des-archives-et-des-bibliotheques-evol05": "le-bibliographe-moderne",
  "de-la-philosophie-de-la-nature-ou-traite-de-morale-pour-le-genre-humain": "de-la-philosophie-de-la-nature-sales",
  "nos-auteurs-dramatiques-lauoft": "nos-auteurs-dramatiques",
  "le-livre-mystique-lzgoog": "le-livre-mystique",
  "notes-sur-la-chimie-d-apres-mr-rouelle-maitre-apotiquaire-a-paris-de-l-academie--000016":
    "notes-sur-la-chimie-d-apres-mr-rouelle-maitre-apotiquaire-a-paris-de-l-academie-",
};

async function main() {
  let added = 0;
  for (const [oldSlug, slug] of Object.entries(MAP)) {
    if (await p.book.count({ where: { slug: oldSlug } })) {
      console.log(`⏭  ${oldSlug} : une fiche porte encore ce slug, rien à faire`);
      continue;
    }
    const owner = await p.book.findFirst({ where: { oldSlugs: { has: oldSlug } }, select: { slug: true } });
    if (owner) {
      console.log(`⏭  ${oldSlug} : déjà redirigé vers ${owner.slug}`);
      continue;
    }
    const target = await p.book.findFirst({ where: { slug, isPublished: true }, select: { id: true } });
    if (!target) {
      console.log(`⚠  ${oldSlug} : livre cible ${slug} introuvable ou dépublié, ignoré`);
      continue;
    }
    if (!DRY_RUN) await p.book.update({ where: { id: target.id }, data: { oldSlugs: { push: oldSlug } } });
    console.log(`${DRY_RUN ? "🔎" : "✅"} ${oldSlug} -> ${slug}`);
    added++;
  }
  console.log(`\nTerminé : ${added} redirection(s) ${DRY_RUN ? "à ajouter (simulation)" : "ajoutée(s)"}.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => p.$disconnect());
