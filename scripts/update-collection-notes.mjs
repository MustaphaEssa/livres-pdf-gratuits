// Remplace les présentations génériques (métadonnées d'édition) des livres
// des 12 listes thématiques par une phrase écrite à la main.
// Ne touche qu'aux listes créées par seed-collections-themes.mjs.
// Usage :  node --env-file=.env scripts/update-collection-notes.mjs [--dry-run]
import { PrismaClient } from "@prisma/client";

const p = new PrismaClient();
const DRY_RUN = process.argv.includes("--dry-run");

const THEMES = [
  "grands-romans-realistes",
  "aventures-et-voyages-extraordinaires",
  "theatre-classique-de-moliere-a-rostand",
  "poesie-francaise-incontournables",
  "fantastique-et-frissons",
  "l-esprit-des-lumieres",
  "courts-classiques-a-lire-en-une-soiree",
  "classiques-pour-la-jeunesse",
  "classiques-gothiques-et-epouvante",
  "grands-romans-anglais-austen-bronte",
  "aventure-et-science-fiction-en-anglais",
  "classiques-anglais-courts",
];

const NOTES = {
  "eugenie-grandet-00balz":
    "À Saumur, la fortune immense et l'avarice du père Grandet pèsent sur sa fille Eugénie, qui tombe amoureuse de son cousin ruiné.",
  "bel-ami":
    "Georges Duroy, ancien soldat sans le sou, grimpe dans le Paris de la presse et de l'argent en séduisant les femmes qui peuvent l'aider.",
  "une-vie":
    "Jeanne sort du couvent pleine de rêves ; mariage, trahisons et deuils vont user ses illusions. Le premier roman de Maupassant.",
  "le-tour-du-monde-en-quatre-vingts-jours":
    "Pour un pari de 20 000 livres, l'impassible Phileas Fogg et son domestique Passepartout tentent de boucler le tour du monde en 80 jours.",
  "michel-strogoff-de-moscou-a-irkoutsk":
    "Courrier du tsar, Michel Strogoff doit traverser la Sibérie envahie par les Tartares pour porter un message vital jusqu'à Irkoutsk.",
  "cinq-semaines-en-ballon":
    "Le docteur Fergusson traverse l'Afrique d'est en ouest à bord d'un ballon. Le premier des Voyages extraordinaires de Jules Verne.",
  "moliere-le-misanthrope":
    "Alceste ne supporte ni la flatterie ni l'hypocrisie du monde, mais il aime Célimène, la coquette qui en vit. Une comédie en vers.",
  "la-folle-journee-ou-le-mariage-de-figaro":
    "Le jour de ses noces, Figaro doit déjouer les manœuvres du comte Almaviva, qui convoite sa fiancée Suzanne. Une comédie qui fit scandale en 1784.",
  "les-fleurs-du-mal":
    "Le recueil qui valut à Baudelaire un procès en 1857 : spleen, beauté, amour et vertige de la ville moderne, en vers d'une grande musique.",
  "petits-poemes-en-prose-baudelaire":
    "Aussi appelé Le spleen de Paris : cinquante poèmes en prose où Baudelaire capte la foule, la misère et les rêveries de la grande ville.",
  "les-contemplations":
    "Le grand recueil de Victor Hugo, partagé entre la joie de « Autrefois » et le deuil de « Aujourd'hui », après la mort de sa fille Léopoldine.",
  "poesies-00rimb":
    "Les poèmes de jeunesse de Rimbaud, dont « Le dormeur du val », « Ma bohème » et « Le bateau ivre », écrits avant ses 20 ans.",
  "les-fables-de-la-fontaine":
    "Le corbeau et le renard, la cigale et la fourmi, le loup et l'agneau : des fables en vers qui montrent les hommes sous des traits d'animaux.",
  "premieres-poesies-1829-1835":
    "Les premiers vers d'Alfred de Musset, entre fantaisie, ironie et romantisme, dont les « Contes d'Espagne et d'Italie ».",
  "poesies-nouvelles-musset":
    "On y trouve « Les Nuits », où le poète dialogue avec sa Muse après une rupture amoureuse : le sommet lyrique de Musset.",
  "la-venus-d-ille":
    "Dans un village du Roussillon, on déterre une statue de Vénus au regard inquiétant, la veille d'un mariage. Une nouvelle fantastique de Mérimée.",
  "le-fantome-de-l-opera":
    "Sous l'Opéra de Paris vit un être masqué qui terrorise la troupe et se prend de passion pour la jeune chanteuse Christine Daaé.",
  "le-mystere-de-la-chambre-jaune":
    "Une jeune femme est agressée dans une chambre fermée de l'intérieur. Le reporter Joseph Rouletabille mène l'enquête : un classique du roman policier.",
  "contes-cruels":
    "Des récits noirs et ironiques où Villiers de l'Isle-Adam se moque du progrès et de la bourgeoisie, dont « Véra », histoire d'un amour plus fort que la mort.",
  "le-diable-amoureux":
    "À Naples, un jeune officier invoque le diable, qui lui apparaît sous les traits de la charmante Biondetta. Un des premiers récits fantastiques français.",
  "zadig-ou-la-destinee-histoire-orientale":
    "Zadig, jeune Babylonien sage et vertueux, enchaîne les malheurs et les revers de fortune. Un conte philosophique de Voltaire sur le destin.",
  "du-contrat-social-ou-principes-de-droit-politique":
    "« L'homme est né libre, et partout il est dans les fers. » Rousseau cherche ce qui rend un pouvoir légitime : un texte clé de la pensée politique.",
  "colomba":
    "De retour en Corse, le lieutenant Orso est poussé par sa sœur Colomba à venger la mort de leur père. Une nouvelle de Mérimée sur la vendetta.",
  "le-dernier-jour-d-un-condamne":
    "Les dernières heures d'un condamné à mort racontées par lui-même. Un plaidoyer de Victor Hugo contre la peine de mort.",
  "lettres-de-mon-moulin":
    "Depuis son moulin de Provence, Daudet raconte la chèvre de M. Seguin, l'élixir du père Gaucher et d'autres histoires pleines de soleil.",
  "les-petites-filles-modeles":
    "Camille et Madeleine, sages et généreuses, accueillent la petite Sophie, malheureuse chez sa belle-mère. On y retrouve l'héroïne des Malheurs de Sophie.",
  "contes-merveilleux-tome-i":
    "Premier tome des contes d'Andersen, le maître danois du conte, entre merveilleux, humour et émotion.",
  "contes-choisis-de-la-famille":
    "Des contes populaires recueillis par les frères Grimm, comme on les racontait autrefois au coin du feu.",
  "le-petit-chose":
    "Daniel Eyssette, surnommé le Petit Chose, quitte le Midi pour devenir surveillant de collège puis tenter sa chance à Paris. Un roman en partie autobiographique.",
  "tartarin-de-tarascon":
    "Grand chasseur de casquettes et grand vantard, Tartarin part chasser le lion en Algérie. Une satire pleine d'humour du Midi.",
  "northanger-abbey-jane-austen":
    "Catherine Morland, an avid reader of Gothic novels, imagines dark secrets everywhere at Northanger Abbey. Jane Austen's playful satire of the genre.",
};

async function main() {
  let updated = 0;
  for (const [bookSlug, note] of Object.entries(NOTES)) {
    const book = await p.book.findUnique({ where: { slug: bookSlug }, select: { id: true } });
    if (!book) {
      console.log(`⚠  ${bookSlug} : introuvable, ignoré`);
      continue;
    }
    const links = await p.collectionBook.findMany({
      where: { bookId: book.id, collection: { slug: { in: THEMES } } },
      select: { collectionId: true, collection: { select: { slug: true } } },
    });
    for (const l of links) {
      if (!DRY_RUN) {
        await p.collectionBook.update({
          where: { collectionId_bookId: { collectionId: l.collectionId, bookId: book.id } },
          data: { note },
        });
      }
      console.log(`${DRY_RUN ? "🔎" : "✅"} ${l.collection.slug} / ${bookSlug}`);
      updated++;
    }
  }
  console.log(`\nTerminé : ${updated} présentation(s) ${DRY_RUN ? "à mettre à jour (simulation)" : "mise(s) à jour"}.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => p.$disconnect());
