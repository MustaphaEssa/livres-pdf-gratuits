// Musset, « On ne badine pas avec l'amour » : pages du tome III des Œuvres complètes, pièce p. 178 à 230.
import type { StudyPath } from "./study-paths";

export const BADINE: StudyPath = {
  bookSlug: "uvres-completes-de-alfred-de-musset-tome-3",
  title: "On ne badine pas avec l'amour",
  author: "Alfred de Musset",
  year: 1834,
  exam: "Bac de français 2027",
  theme: "Les jeux du cœur et de la parole",
  source: {
    label: "programme de français 2027 (Bulletin officiel)",
    url: "https://www.education.gouv.fr/bo/2025/Hebdo30/MENE2518792N",
  },
  metaTitle: "On ne badine pas avec l'amour : réviser pour le bac",
  metaDescription:
    "La pièce de Musset scène par scène pour le bac 2027 : planning de lecture, quiz de 20 questions avec la page, citations, oral et fiche à imprimer.",
  lead: "Lisez la pièce de Musset, vérifiez que vous avez suivi le jeu entre Camille et Perdican et entraînez-vous pour l'oral. Chaque réponse renvoie à la bonne page.",
  unit: { one: "Scène", many: "Scènes" },
  unitNames: [
    "I, 1", "I, 2", "I, 3", "I, 4", "I, 5",
    "II, 1", "II, 2", "II, 3", "II, 4", "II, 5",
    "III, 1", "III, 2", "III, 3", "III, 4", "III, 5", "III, 6", "III, 7", "III, 8",
  ],
  chapterPages: [
    178, 180, 185, 189, 191,
    193, 197, 197, 198, 201,
    210, 211, 215, 218, 219, 220, 224, 229,
  ],
  lastPage: 230,
  parts: [
    {
      title: "Acte I : le retour au château",
      from: 1,
      to: 5,
      summary:
        "Le baron attend son fils Perdican, devenu docteur, et sa nièce Camille, qui sort du couvent. Il veut les marier. Perdican retrouve son enfance avec joie ; Camille reste froide et lui refuse un baiser.",
      points: [
        "Le Chœur commente l'action et se moque des personnages.",
        "Maître Blazius et maître Bridaine sont deux figures comiques.",
        "Perdican invite Rosette, la sœur de lait de Camille.",
      ],
    },
    {
      title: "Acte II : le débat sur l'amour",
      from: 6,
      to: 10,
      summary:
        "Camille annonce qu'elle repart au couvent. À la fontaine, elle interroge Perdican sur ses amours et parle d'une religieuse trompée. Perdican répond qu'il faut aimer même si l'on souffre.",
      points: [
        "Camille a peur de souffrir et veut un amour éternel.",
        "Perdican accuse les religieuses de l'avoir influencée.",
        "La scène 5 est le grand affrontement de la pièce.",
      ],
    },
    {
      title: "Acte III : le jeu devient cruel",
      from: 11,
      to: 18,
      summary:
        "Perdican lit une lettre de Camille et, blessé, fait la cour à Rosette devant elle. Camille réplique en cachant Rosette pour qu'elle entende Perdican. Les deux jeunes gens s'avouent enfin leur amour, mais Rosette meurt.",
      points: [
        "L'orgueil pousse chacun à piéger l'autre.",
        "Rosette, qui croyait aux promesses, est la victime.",
        "La pièce, commencée comme une comédie, finit en drame.",
      ],
    },
  ],
  quiz: [
    { question: "Qui arrive sur sa mule au début de la pièce ?", options: ["Maître Blazius", "Maître Bridaine", "Le baron"], answer: 0, page: 178, proof: "Doucement bercé sur sa mule fringante, *messer Blazius* s'avance" },
    { question: "Quel âge Perdican vient-il d'avoir ?", options: ["Dix-huit ans", "Vingt et un ans", "Vingt-cinq ans"], answer: 1, page: 180, proof: "Mon fils a eu hier matin, à midi huit minutes, *vingt et un ans* comptés;" },
    { question: "D'où vient Camille ?", options: ["De Paris", "D'Italie", "Du couvent"], answer: 2, page: 180, proof: "Elle a quitté *le couvent* sur l'ordre exprès de monseigneur," },
    { question: "Quel projet le baron a-t-il formé ?", options: ["Marier son fils avec sa nièce", "Envoyer Perdican à la cour", "Vendre son château"], answer: 0, page: 182, proof: "J'ai formé le dessein de *marier mon fils avec ma nièce*;" },
    { question: "Que refuse Camille à son cousin à son arrivée ?", options: ["De lui parler", "Un baiser", "De dîner avec lui"], answer: 1, page: 187, proof: "Sais-tu que cela n'a rien de beau, Camille, de m'avoir refusé *un baiser*?" },
    { question: "Qui est Rosette ?", options: ["La servante de dame Pluche", "La nièce du curé", "La sœur de lait de Camille"], answer: 2, page: 190, proof: "C'est Rosette, la *soeur de lait* de votre cousine Camille." },
    { question: "Qu'est-ce que Camille dit être venue recueillir ?", options: ["Le bien de sa mère", "La bénédiction du baron", "Les lettres de son père"], answer: 0, page: 195, proof: "Je suis venue ici pour recueillir *le bien de ma mère*;" },
    { question: "Où Camille donne-t-elle rendez-vous à Perdican ?", options: ["Au lavoir", "À la petite fontaine", "Dans la galerie"], answer: 1, page: 201, proof: "«Trouvez-vous à midi à *la petite fontaine*.»" },
    { question: "Qu'annonce Camille à la fontaine ?", options: ["Qu'elle se marie ailleurs", "Qu'elle part en Italie", "Qu'elle va prendre le voile"], answer: 2, page: 201, proof: "et je viens vous la dire: je vais *prendre le voile*." },
    { question: "Comment s'appelle la religieuse dont Camille rapporte les récits ?", options: ["Louise", "Isabelle", "Pluche"], answer: 0, page: 205, proof: "c'est que tous les récits de *Louise*," },
    { question: "Qu'est-ce que Camille veut éviter en aimant ?", options: ["S'ennuyer", "Souffrir", "Être pauvre"], answer: 1, page: 207, proof: "Je veux aimer, mais je *ne veux pas souffrir*;" },
    { question: "Selon Perdican, qu'y a-t-il au monde de saint et sublime ?", options: ["La vie religieuse", "La nature", "L'union de deux êtres imparfaits"], answer: 2, page: 210, proof: "c'est *l'union* de deux de ces êtres si imparfaits" },
    { question: "Comment Perdican découvre-t-il les pensées de Camille ?", options: ["En ouvrant sa lettre", "En écoutant à la porte", "Par le récit du baron"], answer: 0, page: 214, proof: "_Il *ouvre la lettre* et lit._" },
    { question: "Que passe Perdican au cou de Rosette ?", options: ["Un collier de perles", "Sa chaîne d'or", "Une croix"], answer: 1, page: 217, proof: "Vous me donnez *votre chaîne d'or*?" },
    { question: "Que jette Perdican dans la fontaine ?", options: ["La lettre de Camille", "Une fleur", "Une bague offerte par Camille"], answer: 2, page: 217, proof: "regarde! c'était *une bague que m'avait donnée Camille*." },
    { question: "Que répond Camille quand dame Pluche annonce que le départ est prêt ?", options: ["Qu'elle ne partira pas aujourd'hui", "Qu'elle part à pied", "Qu'il faut attendre le baron"], answer: 0, page: 219, proof: "Allez au diable, vous et votre âne! *je ne partirai pas aujourd'hui*." },
    { question: "Comment Rosette réagit-elle en entendant Perdican dire qu'il aime Camille ?", options: ["Elle rit", "Elle s'évanouit", "Elle s'enfuit du village"], answer: 1, page: 223, proof: "d'où vient donc qu'*elle s'est évanouie* en vous entendant" },
    { question: "Que décide Perdican après le piège de Camille ?", options: ["De quitter le château", "D'entrer dans les ordres", "D'épouser Rosette"], answer: 2, page: 225, proof: "Vous comptez donc réellement que vous *épouserez Rosette*?" },
    { question: "Où Camille et Perdican s'avouent-ils leur amour ?", options: ["Dans un oratoire", "À la fontaine", "Dans le village"], answer: 0, page: 229, proof: "_[Un *oratoire*.]_" },
    { question: "Comment la pièce se termine-t-elle ?", options: ["Par le mariage de Camille", "Par la mort de Rosette", "Par le départ de Perdican"], answer: 1, page: 230, proof: "*Elle est morte.* Adieu, Perdican!" },
  ],
  quotes: [
    { start: "L'amitié ni l'amour ne doivent recevoir", end: "que ce qu'ils peuvent rendre.", page: 184, theme: "Cœur", use: "Pour la prudence de Camille dès son arrivée." },
    { start: "Je suis comme cela;", end: "c'est ma manière.", page: 187, theme: "Orgueil", use: "Pour la froideur affichée de Camille." },
    { start: "ces arbres et ces prairies enseignent à haute voix", end: "la plus belle de toutes, l'oubli de ce qu'on sait.", page: 190, theme: "Nature", use: "Pour le retour à l'enfance et à la nature." },
    { start: "Des mots sont des mots", end: "et des baisers sont des baisers.", page: 197, theme: "Parole", use: "Pour le bon sens de Rosette face aux beaux discours." },
    { start: "Je veux aimer, mais je ne veux pas souffrir;", end: "je veux aimer d'un amour éternel,", page: 207, theme: "Cœur", use: "Pour l'idéal de Camille." },
    { start: "tu ne mourras pas", end: "sans aimer.", page: 207, theme: "Cœur", use: "Pour la réponse de Perdican au vœu religieux." },
    { start: "J'ai souffert souvent, je me suis trompé quelquefois,", end: "mais j'ai aimé.", page: 210, theme: "Cœur", use: "Pour la grande tirade de la fin de l'acte II." },
    { start: "Je voudrais bien savoir", end: "si je suis amoureux.", page: 211, theme: "Orgueil", use: "Pour les hésitations de Perdican." },
    { start: "mais êtes-vous sûr que tout mente dans une femme,", end: "lorsque sa langue ment?", page: 223, theme: "Parole", use: "Pour le double langage et la défense des femmes par Camille." },
    { start: "Orgueil, le plus fatal des conseillers humains,", end: "qu'es-tu venu faire entre cette fille et moi?", page: 229, theme: "Orgueil", use: "Pour expliquer le drame final." },
  ],
  oral: [
    {
      question: "Pourquoi Camille et Perdican ne s'avouent-ils pas leur amour plus tôt ?",
      hints: [
        { label: "La peur.", text: "Camille refuse de souffrir.", page: 207 },
        { label: "Le dépit.", text: "Perdican veut prouver qu'il en aime une autre.", page: 215 },
        { label: "L'orgueil.", text: "Perdican le désigne comme le coupable.", page: 229 },
      ],
    },
    {
      question: "La parole sert-elle à dire la vérité ?",
      hints: [
        { label: "Une leçon apprise.", text: "Camille reconnaît qu'on lui a peut-être fait la leçon.", page: 207 },
        { label: "Une mise en scène.", text: "Perdican parle à Rosette pour être entendu de Camille.", page: 217 },
        { label: "Un piège.", text: "Camille cache Rosette derrière un rideau.", page: 221 },
      ],
    },
    {
      question: "Qui est responsable de la mort de Rosette ?",
      hints: [
        { label: "Perdican.", text: "Il lui promet le mariage.", page: 218 },
        { label: "Camille.", text: "Elle lui fait entendre l'aveu adressé à une autre.", page: 223 },
        { label: "Les deux.", text: "« nous avons joué avec la vie et la mort ».", page: 230 },
      ],
    },
    {
      question: "La pièce est-elle une comédie ?",
      hints: [
        { label: "Oui.", text: "Le Chœur décrit la guerre des deux gloutons.", page: 186 },
        { label: "Non.", text: "Le dernier mot annonce une mort.", page: 230 },
        { label: "Mélange.", text: "La scène de la fontaine passe du billet au grand débat.", page: 201 },
      ],
    },
  ],
  sheet: {
    story:
      "Le baron veut marier son fils Perdican à sa nièce Camille, sortie du couvent. Camille se dérobe, Perdican, blessé, courtise la paysanne Rosette. Quand les deux jeunes gens s'avouent enfin qu'ils s'aiment, Rosette meurt et Camille dit adieu à Perdican.",
    people: [
      { name: "Perdican", text: "fils du baron, sensible et orgueilleux" },
      { name: "Camille", text: "sa cousine, élevée au couvent" },
      { name: "Rosette", text: "sœur de lait de Camille, victime du jeu" },
      { name: "Le baron, Blazius, Bridaine, dame Pluche", text: "les figures comiques" },
    ],
    themes: [
      { name: "L'amour", text: "peur de souffrir ou désir de vivre" },
      { name: "La parole", text: "discours appris, mise en scène, piège" },
      { name: "L'orgueil", text: "ce qui sépare les deux héros" },
      { name: "La religion", text: "le couvent contre le monde" },
    ],
    quotes: [0, 4, 6, 8, 9],
    passages: [
      { name: "La fontaine : le débat", page: 201 },
      { name: "La cour à Rosette", page: 217 },
      { name: "L'oratoire et le dénouement", page: 229 },
    ],
  },
  article: {
    slug: "bac-francais-2027-oeuvres-au-programme-pdf",
    label: "Lire notre page sur les œuvres au programme en 2027",
  },
  checked: "2026-12-30",
};
