// Crée 12 listes thématiques choisies à la main (livres repérés par leur slug).
// Idempotent : une collection dont le slug existe déjà est ignorée.
// Un slug introuvable ou dépublié est sauté (le reste de la liste est créé).
// Usage :  node --env-file=.env scripts/seed-collections-themes.mjs
//          node --env-file=.env scripts/seed-collections-themes.mjs --dry-run
// Les traductions des titres et descriptions sont dans src/i18n/collections.ts.
import { PrismaClient } from "@prisma/client";

const p = new PrismaClient();
const DRY_RUN = process.argv.includes("--dry-run");

// Ordre de création : anglais d'abord, français ensuite, pour que les listes
// françaises (créées en dernier) passent en tête de /collections et de l'accueil.
const COLLECTIONS = [
  // --- Livres en anglais -----------------------------------------------------
  {
    slug: "classiques-anglais-courts",
    title: "Classiques anglais courts, à lire en une soirée",
    description:
      "Des chefs-d'œuvre de la littérature anglaise de moins de 100 pages : idéal pour lire en anglais sans se lancer dans un pavé.",
    books: [
      "alice-s-adventures-in-wonderland-lewis-carroll",
      "the-wonderful-wizard-of-oz",
      "a-christmas-carol-in-prose-being-a-ghost-story-of-christmas-charles-dickens",
      "the-strange-case-of-dr-jekyll-and-mr-hyde-robert-louis-stevenson",
      "the-call-of-the-wild-jack-london",
      "the-time-machine",
      "heart-of-darkness-joseph-conrad",
      "the-turn-of-the-screw",
    ],
  },
  {
    slug: "aventure-et-science-fiction-en-anglais",
    title: "Aventure et science-fiction en anglais",
    description:
      "Îles au trésor, baleines, voyages dans le temps et invasions martiennes : les grands récits d'aventure de langue anglaise.",
    books: [
      "treasure-island-robert-louis-stevenson",
      "moby-dick-or-the-whale-herman-melville",
      "the-call-of-the-wild-jack-london",
      "adventures-of-huckleberry-finn-mark-twain",
      "the-adventures-of-tom-sawyer-complete-mark-twain",
      "the-time-machine",
      "the-war-of-the-worlds",
      "heart-of-darkness-joseph-conrad",
    ],
  },
  {
    slug: "grands-romans-anglais-austen-bronte",
    title: "Grands romans anglais : Austen, les Brontë, Dickens",
    description:
      "Les romans anglais du XIXe siècle qu'on lit encore partout : amours contrariées, héroïnes fortes et portraits de société.",
    books: [
      "pride-and-prejudice-jane-austen",
      "emma-jane-austen",
      "sense-and-sensibility-jane-austen",
      "northanger-abbey-jane-austen",
      "jane-eyre-an-autobiography-charlotte-bronte",
      "wuthering-heights-emily-bronte",
      "little-women-louisa-may-alcott",
      "great-expectations-charles-dickens",
    ],
  },
  {
    slug: "classiques-gothiques-et-epouvante",
    title: "Classiques gothiques et d'épouvante (en anglais)",
    description:
      "Créatures, vampires, doubles maléfiques et fantômes : les romans qui ont inventé l'épouvante moderne.",
    books: [
      "frankenstein-or-the-modern-prometheus-mary-shelley",
      "dracula-bram-stoker",
      "the-strange-case-of-dr-jekyll-and-mr-hyde-robert-louis-stevenson",
      "the-picture-of-dorian-gray-oscar-wilde",
      "the-turn-of-the-screw",
      "the-invisible-man-a-grotesque-romance",
      "a-christmas-carol-in-prose-being-a-ghost-story-of-christmas-charles-dickens",
    ],
  },

  // --- Livres en français ----------------------------------------------------
  {
    slug: "classiques-pour-la-jeunesse",
    title: "Classiques pour la jeunesse",
    description:
      "Comtesse de Ségur, Andersen, Grimm, Daudet et Jules Verne : des lectures à partager avec les enfants, ou à retrouver.",
    books: [
      "les-malheurs-de-sophie",
      "les-petites-filles-modeles",
      "contes-merveilleux-tome-i",
      "contes-choisis-de-la-famille",
      "le-petit-chose",
      "tartarin-de-tarascon",
      "voyage-au-centre-de-la-terre",
      "le-tour-du-monde-en-quatre-vingts-jours",
    ],
  },
  {
    slug: "courts-classiques-a-lire-en-une-soiree",
    title: "Courts classiques à lire en une soirée",
    description:
      "Nouvelles et récits de moins de 100 pages : de grands textes de Maupassant, Flaubert, Hugo ou Voltaire, à lire d'une traite.",
    books: [
      "boule-de-suif",
      "trois-contes",
      "colomba",
      "le-dernier-jour-d-un-condamne",
      "la-venus-d-ille",
      "l-ingenu",
      "lettres-de-mon-moulin",
      "le-diable-amoureux",
    ],
  },
  {
    slug: "l-esprit-des-lumieres",
    title: "L'esprit des Lumières",
    description:
      "Voltaire, Montesquieu, Rousseau et Diderot : contes philosophiques et grands textes qui ont changé la façon de penser.",
    books: [
      "zadig-ou-la-destinee-histoire-orientale",
      "micromegas",
      "l-ingenu",
      "lettres-persanes-tome-i",
      "du-contrat-social-ou-principes-de-droit-politique",
      "les-reveries-du-promeneur-solitaire",
      "jacques-le-fataliste-et-son-maitre",
      "le-neveu-de-rameau",
      "supplement-au-voyage-de-bougainville",
    ],
  },
  {
    slug: "fantastique-et-frissons",
    title: "Fantastique et frissons",
    description:
      "Le Horla, la Vénus d'Ille, Poe traduit par Baudelaire, Gaston Leroux : des récits pour douter de ce qu'on voit.",
    books: [
      "le-horla",
      "histoires-extraordinaires",
      "nouvelles-histoires-extraordinaires",
      "la-venus-d-ille",
      "le-fantome-de-l-opera",
      "le-mystere-de-la-chambre-jaune",
      "contes-cruels",
      "le-diable-amoureux",
      "le-cas-etrange-du-docteur-jekyll-un-logement-pour-la-nuit",
    ],
  },
  {
    slug: "poesie-francaise-incontournables",
    title: "Poésie française : les incontournables",
    description:
      "Baudelaire, Hugo, Rimbaud, Musset et La Fontaine : les recueils qu'on cite encore, à lire ou relire vers à vers.",
    books: [
      "les-fleurs-du-mal",
      "petits-poemes-en-prose-le-spleen-de-paris-le-jeune-enchanteur",
      "les-contemplations",
      "poesies-00rimb",
      "une-saison-en-enfer",
      "les-fables-de-la-fontaine",
      "premieres-poesies-1829-1835",
      "poesies-nouvelles-rolla-les-nuits-poesies-nouvelles-contes-en-vers-1836-a-1852",
    ],
  },
  {
    slug: "theatre-classique-de-moliere-a-rostand",
    title: "Le théâtre classique, de Molière à Rostand",
    description:
      "Comédies de Molière, tragédie de Racine, Figaro de Beaumarchais et Cyrano : les pièces les plus jouées du répertoire.",
    books: [
      "le-tartuffe-ou-l-imposteur",
      "moliere-le-misanthrope",
      "l-avare",
      "le-malade-imaginaire",
      "britannicus-tragedie",
      "la-folle-journee-ou-le-mariage-de-figaro",
      "le-barbier-de-seville-ou-la-precaution-inutile",
      "cyrano-de-bergerac",
    ],
  },
  {
    slug: "aventures-et-voyages-extraordinaires",
    title: "Aventures et voyages extraordinaires",
    description:
      "Dumas et Jules Verne : mousquetaires, vengeance, sous-marins, ballons et tours du monde. Les grands romans d'aventure.",
    books: [
      "les-trois-mousquetaires",
      "le-comte-de-monte-cristo",
      "vingt-mille-lieues-sous-les-mers",
      "le-tour-du-monde-en-quatre-vingts-jours",
      "voyage-au-centre-de-la-terre",
      "l-ile-mysterieuse",
      "michel-strogoff-de-moscou-a-irkoutsk",
      "cinq-semaines-en-ballon",
    ],
  },
  {
    slug: "grands-romans-realistes",
    title: "Les grands romans réalistes du XIXe siècle",
    description:
      "Balzac, Flaubert, Stendhal, Zola et Maupassant : le XIXe siècle raconté par ceux qui l'ont vécu. Les romans les plus étudiés.",
    books: [
      "le-pere-goriot",
      "eugenie-grandet-00balz",
      "madame-bovary",
      "germinal",
      "l-assommoir",
      "au-bonheur-des-dames",
      "le-rouge-et-le-noir",
      "bel-ami",
      "une-vie",
    ],
  },
];

// --- Notes (même logique que seed-collections.mjs) ---------------------------
const FALLBACKS = [
  "Une œuvre du domaine public, libre à lire, à télécharger et à partager.",
  "Un texte patrimonial à (re)découvrir, gratuitement et sans compte.",
  "Un classique accessible à tous, en lecture en ligne comme en PDF.",
  "À redécouvrir : un ouvrage du domaine public, entièrement gratuit.",
  "Un titre de la bibliothèque libre, à lire à votre rythme.",
  "Une lecture du domaine public, offerte à tous les curieux.",
];

function isCatalogJunk(d) {
  return (
    /biblioth[eè]que interuniversitaire|available at|microfiche|reproduction|photocopie|\[from old catalog\]|pleine page|planche|^pl\.|^première section|^reprod\b/i.test(
      d
    ) || /^[\s\p{P}\d]+$/u.test(d)
  );
}

function makeNote(book, index) {
  const d = (book.description || "").trim().replace(/\s+/g, " ");
  if (d.length >= 60 && !isCatalogJunk(d)) {
    const firstSentence = d.match(/^.{60,180}?[.!?](\s|$)/);
    if (firstSentence) return firstSentence[0].trim();
    if (d.length <= 190) return d;
    return d.slice(0, 180).replace(/\s+\S*$/, "") + "…";
  }
  return FALLBACKS[index % FALLBACKS.length];
}

// --- Exécution -----------------------------------------------------------------
async function main() {
  let created = 0;
  let skipped = 0;
  for (const def of COLLECTIONS) {
    if (await p.collection.count({ where: { slug: def.slug } })) {
      console.log(`⏭  ${def.slug} : existe déjà, ignorée`);
      skipped++;
      continue;
    }
    const found = await p.book.findMany({
      where: { slug: { in: def.books }, isPublished: true },
      select: { id: true, slug: true, description: true },
    });
    const bySlug = new Map(found.map((b) => [b.slug, b]));
    const missing = def.books.filter((s) => !bySlug.has(s));
    const books = def.books.map((s) => bySlug.get(s)).filter(Boolean);
    if (missing.length) console.log(`⚠  ${def.slug} : introuvables ou dépubliés : ${missing.join(", ")}`);
    if (books.length < 4) {
      console.log(`⚠  ${def.slug} : moins de 4 livres, ignorée`);
      skipped++;
      continue;
    }
    if (DRY_RUN) {
      console.log(`🔎 ${def.slug} : ${books.length} livres (simulation, rien créé)`);
      continue;
    }
    await p.collection.create({
      data: {
        slug: def.slug,
        title: def.title,
        description: def.description,
        isPublished: true,
        books: {
          create: books.map((b, i) => ({ bookId: b.id, order: i, note: makeNote(b, i) })),
        },
      },
    });
    console.log(`✅ ${def.slug} : ${books.length} livres`);
    created++;
    // createdAt distinct pour garder l'ordre d'affichage voulu
    await new Promise((r) => setTimeout(r, 1100));
  }
  console.log(`\nTerminé : ${created} créée(s), ${skipped} ignorée(s).`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => p.$disconnect());
