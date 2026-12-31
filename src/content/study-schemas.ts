// Schéma « Comprendre en un coup d'œil » d'un parcours : personnages, action et thèmes.
// Chaque chapitre indiqué a été relevé dans le texte du livre ; il donne le lien vers la page du PDF.
import type { StudyPath, StudySchema } from "./study-paths";

const SCHEMAS: Record<string, StudySchema> = {
  "therese-raquin": {
    main: [
      { name: "Camille", role: "Cousin et mari de Thérèse, malade depuis l'enfance" },
      { name: "Thérèse", role: "Nièce de Mme Raquin, élevée avec Camille" },
      { name: "Laurent", role: "Ami de Camille, peintre raté, employé" },
    ],
    links: ["mariés sans amour", "amants"],
    crime: { text: "Laurent noie Camille à Saint-Ouen, sous les yeux de Thérèse", chapter: 11 },
    others: [
      { name: "Mme Raquin", role: "Mère de Camille et tante de Thérèse. Paralysée, elle apprend la vérité." },
      { name: "Michaud", role: "Ancien commissaire de police, invité du jeudi. Il ne voit rien." },
      { name: "Olivier et Suzanne", role: "Le fils de Michaud et sa femme, invités du jeudi." },
      { name: "Grivet", role: "Employé, invité du jeudi." },
    ],
    timeline: [
      { title: "L'ennui", text: "Une enfance enfermée, puis un mariage et la boutique à Paris.", from: 1, to: 4 },
      { title: "La passion", text: "Thérèse et Laurent deviennent amants et pensent au crime.", from: 5, to: 10 },
      { title: "Le meurtre", text: "La noyade passe pour un accident.", from: 11, to: 15 },
      { title: "Le mariage", text: "Les amants s'épousent, hantés par le noyé.", from: 16, to: 23 },
      { title: "La vérité", text: "Mme Raquin, paralysée, apprend le crime sans pouvoir parler.", from: 24, to: 28 },
      { title: "La chute", text: "La haine, puis le double suicide devant Mme Raquin.", from: 29, to: 32 },
    ],
    themes: [
      {
        name: "Le noyé qui revient",
        scenes: [
          { label: "le portrait verdâtre", chapter: 6 },
          { label: "la Morgue", chapter: 13 },
          { label: "la nuit de noces", chapter: 21 },
          { label: "les dessins de Laurent", chapter: 25 },
        ],
      },
      {
        name: "Le corps et les nerfs",
        scenes: [
          { label: "la morsure au cou", chapter: 11 },
          { label: "les nuits de terreur", chapter: 22 },
        ],
      },
      {
        name: "Le regard et le silence",
        scenes: [
          { label: "la paralysie", chapter: 26 },
          { label: "la tentative de dénonciation", chapter: 27 },
          { label: "la dernière scène", chapter: 32 },
        ],
      },
    ],
  },
  "le-dernier-jour-d-un-condamne": {
    main: [
      { name: "Marie", role: "Sa fille de trois ans. Elle ne le reconnaît plus." },
      { name: "Le condamné", role: "Narrateur sans nom, dont on ignore le crime" },
      { name: "Le prêtre", role: "L'aumônier chargé de le préparer à mourir" },
    ],
    links: ["son dernier amour", "le console mal"],
    others: [
      { name: "Sa mère et sa femme", role: "La famille qu'il laisse derrière lui" },
      { name: "Le friauche", role: "Un autre condamné, qui lui prend sa redingote" },
      { name: "Les forçats", role: "Ils partent pour le bagne sous ses yeux" },
      { name: "La foule", role: "Elle vient à l'exécution comme à un spectacle" },
    ],
    timeline: [
      { title: "La sentence", text: "Le verdict, puis le transfert à Bicêtre.", from: 1, to: 5 },
      { title: "Le journal", text: "Il écrit, compte les jours et lit les murs.", from: 6, to: 12 },
      { title: "La prison", text: "Le départ des forçats et la chanson en argot.", from: 13, to: 18 },
      { title: "Le dernier jour", text: "Le pourvoi est rejeté : départ pour Paris.", from: 19, to: 28 },
      { title: "L'attente", text: "L'espoir d'une grâce et les souvenirs.", from: 29, to: 42 },
      { title: "La fin", text: "La visite de Marie, puis la place de Grève.", from: 43, to: 49 },
    ],
    themes: [
      {
        name: "L'obsession de la mort",
        scenes: [
          { label: "la première phrase", chapter: 1 },
          { label: "la guillotine imaginée", chapter: 27 },
        ],
      },
      {
        name: "La justice comme spectacle",
        scenes: [
          { label: "le ferrage des forçats", chapter: 13 },
          { label: "la foule de la Grève", chapter: 48 },
        ],
      },
      {
        name: "La famille et l'enfance",
        scenes: [
          { label: "Pepa", chapter: 33 },
          { label: "la visite de Marie", chapter: 43 },
        ],
      },
    ],
  },
  "jekyll-and-hyde": {"main":[{"name":"Utterson","role":"Lawyer and friend of Jekyll"},{"name":"Dr Jekyll","role":"Respected doctor"},{"name":"Mr Hyde","role":"His violent double"}],"links":["investigates for","transforms into"],"crime":{"text":"Hyde kills Sir Danvers Carew","chapter":4},"others":[{"name":"Lanyon","role":"Doctor who sees the change"},{"name":"Poole","role":"The butler"},{"name":"Enfield","role":"Tells the first story"}],"timeline":[{"title":"The mystery","text":"The door, the will, Hyde.","from":1,"to":3},{"title":"The murder","text":"A crime and a suspect letter.","from":4,"to":5},{"title":"The silence","text":"Lanyon dies, Jekyll withdraws.","from":6,"to":7},{"title":"The truth","text":"A broken door and two confessions.","from":8,"to":10}],"themes":[{"name":"Duality","scenes":[{"label":"the will","chapter":2},{"label":"man is truly two","chapter":10}]},{"name":"Reputation","scenes":[{"label":"blackmail suspected","chapter":1},{"label":"a good name at stake","chapter":5}]},{"name":"Science","scenes":[{"label":"Lanyon disagrees","chapter":2},{"label":"the potion","chapter":9}]}]},
  "twelfth-night": {"main":[{"name":"Orsino","role":"Duke in love with Olivia"},{"name":"Viola","role":"Disguised as Cesario"},{"name":"Olivia","role":"Countess in mourning"}],"links":["is served and loved by","is loved by"],"others":[{"name":"Sebastian","role":"Viola’s twin"},{"name":"Malvolio","role":"The steward"},{"name":"Maria","role":"Writes the letter"},{"name":"Sir Toby","role":"Olivia’s uncle"}],"timeline":[{"title":"Disguise","text":"Viola serves Orsino and woos Olivia.","from":1,"to":5},{"title":"The trick","text":"Malvolio finds the letter.","from":6,"to":10},{"title":"Confusion","text":"Declarations, duel, twins mistaken.","from":11,"to":17},{"title":"Recognition","text":"The twins meet.","from":18,"to":18}],"themes":[{"name":"Love","scenes":[{"label":"Orsino’s music","chapter":1},{"label":"patience on a monument","chapter":9},{"label":"Olivia declares herself","chapter":11}]},{"name":"Disguise and identity","scenes":[{"label":"Viola’s plan","chapter":2},{"label":"Sir Topas","chapter":16},{"label":"two persons","chapter":18}]},{"name":"Folly","scenes":[{"label":"the Clown and Olivia","chapter":5},{"label":"the letter","chapter":10},{"label":"midsummer madness","chapter":14}]}]},
  "antony-and-cleopatra": {"main":[{"name":"Cleopatra","role":"Queen of Egypt"},{"name":"Antony","role":"One of the three rulers of Rome"},{"name":"Octavius Caesar","role":"His rival"}],"links":["holds the love of","is defeated by"],"others":[{"name":"Enobarbus","role":"Friend of Antony"},{"name":"Octavia","role":"Caesar’s sister"},{"name":"Charmian","role":"Attendant of the queen"}],"timeline":[{"title":"Egypt and Rome","text":"Antony is called home.","from":1,"to":5},{"title":"Alliance","text":"The marriage to Octavia.","from":6,"to":12},{"title":"Actium","text":"Defeat at sea.","from":13,"to":25},{"title":"Antony’s death","text":"Betrayal feared, then suicide.","from":26,"to":40},{"title":"Cleopatra’s death","text":"The asp.","from":41,"to":42}],"themes":[{"name":"Love and power","scenes":[{"label":"Rome may melt","chapter":1},{"label":"the flight","chapter":22},{"label":"death in her arms","chapter":40}]},{"name":"Loyalty","scenes":[{"label":"Enobarbus hesitates","chapter":25},{"label":"Enobarbus dies","chapter":34},{"label":"Charmian stays","chapter":42}]},{"name":"Egypt and Rome","scenes":[{"label":"Caesar’s reproach","chapter":4},{"label":"the barge","chapter":7},{"label":"the triumph refused","chapter":42}]}]},
  "aux-champs": {
    main: [
      { name: "Les Tuvache", role: "Paysans pauvres, parents de Charlot" },
      { name: "Mme d'Hubières", role: "Femme riche qui n'a pas d'enfant" },
      { name: "Les Vallin", role: "Leurs voisins, parents de Jean" },
    ],
    links: ["refusent de lui céder Charlot", "lui confient Jean contre une rente"],
    others: [
      { name: "M. d'Hubières", role: "Le mari, qui fait l'offre" },
      { name: "Charlot", role: "Le fils gardé" },
      { name: "Jean", role: "Le fils adopté" },
    ],
    timeline: [
      { title: "L'offre", text: "Une même proposition, deux réponses.", from: 1, to: 2 },
      { title: "Les années", text: "Reproches et jalousie entre voisins.", from: 3, to: 3 },
      { title: "Le retour", text: "Jean revient riche, Charlot s'en va.", from: 4, to: 4 },
    ],
    themes: [
      { name: "L'argent", scenes: [{ label: "La rente", chapter: 2 }, { label: "La pension", chapter: 3 }] },
      { name: "La famille", scenes: [{ label: "Le refus", chapter: 2 }, { label: "La rupture", chapter: 4 }] },
    ],
  },
  "la-venus-d-ille": {
    main: [
      { name: "Mlle de Puygarrig", role: "La fiancée, jeune et riche" },
      { name: "Alphonse", role: "Fils de M. de Peyrehorade, sportif et vaniteux" },
      { name: "La Vénus", role: "Statue de bronze trouvée dans le jardin" },
    ],
    links: ["il l'épouse un vendredi", "il lui passe la bague au doigt"],
    crime: { text: "Alphonse est retrouvé mort au lendemain des noces", chapter: 6 },
    others: [
      { name: "Le narrateur", role: "Un archéologue venu de Paris" },
      { name: "M. de Peyrehorade", role: "Antiquaire amateur, fier de sa statue" },
      { name: "Le guide", role: "Il raconte la découverte de la statue" },
      { name: "L'Aragonais", role: "Battu à la paume, il menace Alphonse" },
    ],
    timeline: [
      { title: "La statue", text: "Une découverte qui fait peur au village.", from: 1, to: 3 },
      { title: "Les noces", text: "La partie de paume et la bague passée à la statue.", from: 4, to: 5 },
      { title: "La nuit", text: "La mort d'Alphonse et deux explications possibles.", from: 6, to: 6 },
    ],
    themes: [
      {
        name: "La statue vivante ?",
        scenes: [
          { label: "la jambe cassée", chapter: 1 },
          { label: "la pierre qui rebondit", chapter: 3 },
          { label: "le doigt replié", chapter: 5 },
        ],
      },
      {
        name: "Le savoir et la peur",
        scenes: [
          { label: "l'inscription latine", chapter: 3 },
          { label: "le témoignage de la mariée", chapter: 6 },
        ],
      },
    ],
  },
  "le-menteur": {
    main: [
      { name: "Clarice", role: "Elle plaît d'abord à Dorante ; Alcippe l'aime" },
      { name: "Dorante", role: "Étudiant arrivé de Poitiers, menteur" },
      { name: "Lucrèce", role: "Amie de Clarice, dont Dorante confond le nom" },
    ],
    links: ["il la courtise", "il l'épouse à la fin"],
    others: [
      { name: "Géronte", role: "Père de Dorante, qui veut le marier" },
      { name: "Cliton", role: "Valet de Dorante, témoin des mensonges" },
      { name: "Alcippe", role: "Jaloux, il finit par épouser Clarice" },
      { name: "Philiste", role: "Ami d'Alcippe, il rétablit la vérité" },
    ],
    themes: [
      {
        name: "Les mensonges",
        scenes: [
          { label: "le faux soldat", chapter: 3 },
          { label: "la fête sur l'eau", chapter: 5 },
          { label: "le faux mariage", chapter: 11 },
          { label: "le faux mort", chapter: 22 },
        ],
      },
      {
        name: "La méprise sur les noms",
        scenes: [
          { label: "la rencontre", chapter: 2 },
          { label: "la nuit à la fenêtre", chapter: 19 },
        ],
      },
      {
        name: "L'honneur",
        scenes: [
          { label: "la colère de Géronte", chapter: 32 },
        ],
      },
    ],
  },
  "on-ne-badine-pas-avec-l-amour": {
    main: [
      { name: "Camille", role: "Nièce du baron, elle sort du couvent" },
      { name: "Perdican", role: "Fils du baron, devenu docteur" },
      { name: "Rosette", role: "Paysanne, sœur de lait de Camille" },
    ],
    links: ["ils s'aiment et se défient", "il la courtise par dépit"],
    crime: { text: "Rosette meurt en apprenant que Perdican aime Camille", chapter: 18 },
    others: [
      { name: "Le baron", role: "Il veut marier son fils à sa nièce" },
      { name: "Maître Blazius", role: "Gouverneur de Perdican, personnage comique" },
      { name: "Maître Bridaine", role: "Le curé, rival de Blazius à table" },
      { name: "Le Chœur", role: "Des villageois qui commentent l'action" },
    ],
    themes: [
      {
        name: "L'orgueil",
        scenes: [
          { label: "le baiser refusé", chapter: 2 },
          { label: "la lettre interceptée", chapter: 12 },
        ],
      },
      {
        name: "L'amour et la religion",
        scenes: [
          { label: "le débat à la fontaine", chapter: 10 },
        ],
      },
      {
        name: "Le jeu cruel",
        scenes: [
          { label: "la cour à Rosette", chapter: 13 },
          { label: "l'aveu entendu", chapter: 18 },
        ],
      },
    ],
  },
  "pot-bouille": {
    main: [
      { name: "Auguste Vabre", role: "Marchand, fils du propriétaire" },
      { name: "Berthe", role: "Fille des Josserand" },
      { name: "Octave Mouret", role: "Jeune employé venu de Plassans" },
    ],
    links: ["mariés pour l'argent", "amants"],
    others: [
      { name: "Mme Josserand", role: "Elle veut à tout prix marier ses filles" },
      { name: "M. Josserand", role: "Honnête et épuisé par le travail" },
      { name: "Mme Hédouin", role: "La patronne qu'Octave finit par épouser" },
      { name: "Les bonnes", role: "Elles disent tout haut ce que les salons cachent" },
    ],
    timeline: [
      { title: "L'arrivée", text: "Octave découvre un immeuble très respectable.", from: 1, to: 4 },
      { title: "Le mariage", text: "Les Josserand marient Berthe avec une dot promise.", from: 5, to: 9 },
      { title: "L'argent", text: "Héritage disputé et liaison cachée.", from: 10, to: 13 },
      { title: "Le scandale", text: "Les amants sont surpris, puis tout recommence.", from: 14, to: 18 },
    ],
    themes: [
      {
        name: "La façade et la réalité",
        scenes: [
          { label: "le grand escalier", chapter: 1 },
          { label: "la cour de service", chapter: 6 },
        ],
      },
      {
        name: "L'argent",
        scenes: [
          { label: "la noce et la dot promise", chapter: 8 },
          { label: "la succession Vabre", chapter: 11 },
        ],
      },
      {
        name: "La morale des apparences",
        scenes: [
          { label: "le flagrant délit", chapter: 14 },
          { label: "le dernier mot des bonnes", chapter: 18 },
        ],
      },
    ],
  },
  "a-christmas-carol": {
    main: [
      { name: "Marley", role: "His dead partner, dragging a heavy chain" },
      { name: "Scrooge", role: "A cold and miserly man of business" },
      { name: "Bob Cratchit", role: "His poorly paid clerk, father of Tiny Tim" },
    ],
    links: ["comes to warn him", "employs him"],
    others: [
      { name: "Fred", role: "Scrooge's cheerful nephew" },
      { name: "Fezziwig", role: "His generous former master" },
      { name: "Belle", role: "The woman who released him from their engagement" },
      { name: "Tiny Tim", role: "The sick child of the Cratchits" },
    ],
    timeline: [
      { title: "The miser", text: "Scrooge refuses Christmas and meets Marley.", from: 1, to: 1 },
      { title: "The past", text: "He sees what money has taken from him.", from: 2, to: 2 },
      { title: "The present", text: "He sees how others keep Christmas.", from: 3, to: 3 },
      { title: "The future", text: "He reads his own name on a grave.", from: 4, to: 4 },
      { title: "The change", text: "He wakes up a new man.", from: 5, to: 5 },
    ],
    themes: [
      {
        name: "Money and generosity",
        scenes: [
          { label: "the two collectors", chapter: 1 },
          { label: "Fezziwig's party", chapter: 2 },
          { label: "the pay rise", chapter: 5 },
        ],
      },
      {
        name: "Poverty and society",
        scenes: [
          { label: "the Cratchits' dinner", chapter: 3 },
          { label: "Ignorance and Want", chapter: 3 },
        ],
      },
      {
        name: "Time and redemption",
        scenes: [
          { label: "Marley's chain", chapter: 1 },
          { label: "the grave", chapter: 4 },
        ],
      },
    ],
  },
  "cahier-de-douai": {
    themes: [
      {
        name: "La route et la nature",
        scenes: [
          { label: "la promenade d'été", chapter: 6 },
          { label: "la halte à l'auberge", chapter: 17 },
          { label: "le poète vagabond", chapter: 22 },
        ],
      },
      {
        name: "L'amour",
        scenes: [
          { label: "les baisers", chapter: 5 },
          { label: "la jeunesse", chapter: 8 },
          { label: "le voyage en wagon", chapter: 20 },
        ],
      },
      {
        name: "La guerre et la révolte",
        scenes: [
          { label: "les soldats de 92", chapter: 4 },
          { label: "la colère contre les rois", chapter: 10 },
          { label: "le soldat endormi", chapter: 16 },
          { label: "la fausse victoire", chapter: 19 },
        ],
      },
      {
        name: "La satire",
        scenes: [
          { label: "la déesse enlaidie", chapter: 3 },
          { label: "l'hypocrite", chapter: 12 },
          { label: "les bourgeois", chapter: 13 },
        ],
      },
    ],
  },
};

export const withSchema = (slug: string, path: StudyPath): StudyPath =>
  SCHEMAS[slug] ? { ...path, schema: SCHEMAS[slug] } : path;
