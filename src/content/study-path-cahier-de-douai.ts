// Rimbaud, « Cahier de Douai » : les 22 poèmes, dans l'ordre des pages des « Poésies complètes » (1895).
// Le PDF est un scan reconnu : ne citer que des vers transcrits sans faute (scripts/check-study-paths.mjs).
import type { StudyPath } from "./study-paths";

export const CAHIER_DE_DOUAI: StudyPath = {
  bookSlug: "poesies-completes",
  title: "Cahier de Douai",
  author: "Arthur Rimbaud",
  year: 1870,
  exam: "Bac de français 2027",
  theme: "Émancipations créatrices",
  source: {
    label: "programme de français 2027 (Bulletin officiel)",
    url: "https://www.education.gouv.fr/bo/2025/Hebdo30/MENE2518792N",
  },
  metaTitle: "Cahier de Douai de Rimbaud : réviser pour le bac",
  metaDescription:
    "Les 22 poèmes du Cahier de Douai pour le bac 2027 : planning de lecture, quiz avec la page du recueil, citations, entraînement à l'oral et fiche à imprimer.",
  lead: "Lisez les 22 poèmes, vérifiez que vous les avez compris et entraînez-vous pour l'oral. Chaque réponse renvoie à la bonne page du recueil.",
  unit: { one: "Poème", many: "Poèmes" },
  unitNames: [
    "Les Effarés", "Ce qui retient Nina", "Vénus anadyomène", "Morts de Quatre-vingt-douze", "Comédie en trois baisers",
    "Sensation", "Bal des pendus", "Roman", "Rages de Césars", "Le Mal", "Ophélie", "Le Châtiment de Tartufe", "À la musique",
    "Le Forgeron", "Soleil et chair", "Le Dormeur du val", "Au Cabaret-Vert", "La Maline", "L'Éclatante Victoire de Sarrebrück",
    "Rêvé pour l'hiver", "Le Buffet", "Ma Bohème",
  ],
  chapterPages: [33, 63, 70, 71, 72, 74, 75, 78, 81, 82, 83, 86, 87, 90, 98, 105, 106, 107, 108, 110, 111, 112],
  lastPage: 112,
  parts: [
    {
      title: "Aimer et désirer",
      units: [2, 5, 6, 8, 20],
      summary:
        "Le jeune poète invente des rendez-vous : une promenade dans la campagne, des baisers, un soir de juin, un voyage en train. L'amour est joueur, souvent imaginé au futur.",
      points: [
        "« Sensation » et « Ce qui retient Nina » rêvent d'un départ dans la nature.",
        "Dans « Roman », le poète se moque gentiment de sa propre naïveté.",
        "« Rêvé pour l'hiver » transforme un wagon en nid.",
      ],
    },
    {
      title: "Se révolter",
      units: [4, 9, 10, 14, 16, 19],
      summary:
        "La guerre de 1870 et le Second Empire sont attaqués de front. Rimbaud oppose les soldats morts à ceux qui les envoient mourir, et fait parler le peuple de 1792.",
      points: [
        "Napoléon III est ridiculisé dans « Rages de Césars » et « Sarrebrück ».",
        "« Le Mal » accuse le roi qui raille et un Dieu indifférent.",
        "« Le Dormeur du val » ne révèle la mort qu'au dernier vers.",
      ],
    },
    {
      title: "Se moquer et provoquer",
      units: [1, 3, 7, 12, 13],
      summary:
        "Le poète observe les bourgeois, les hypocrites et les beautés officielles, puis les renverse. Il donne aussi à voir la misère d'enfants affamés.",
      points: [
        "« Vénus anadyomène » détruit l'image de la déesse sortie des eaux.",
        "« Le Châtiment de Tartufe » met l'hypocrite à nu.",
        "« Les Effarés » montre cinq enfants devant un boulanger.",
      ],
    },
    {
      title: "Rêver d'un autre monde",
      units: [11, 15, 17, 18, 21, 22],
      summary:
        "La nature, la mythologie, l'auberge et la route offrent une liberté. Le poète vagabond y trouve ses rimes.",
      points: [
        "« Soleil et chair » appelle au retour des dieux antiques et de l'amour.",
        "« Au Cabaret-Vert » et « La Maline » célèbrent des plaisirs simples.",
        "« Ma Bohème » fait du vagabondage une naissance de la poésie.",
      ],
    },
  ],
  quiz: [
    { question: "Dans « Les Effarés », que regardent les cinq enfants ?", options: ["Une vitrine de jouets", "Le boulanger qui fait le pain", "Un défilé militaire"], answer: 1, page: 33, proof: "Regardent *le boulanger faire* Le lourd pain blond..." },
    { question: "Dans « Comédie en trois baisers », où la jeune femme est-elle assise ?", options: ["Sur la grande chaise du poète", "Sur un banc du jardin", "Au bord du lit"], answer: 0, page: 72, proof: "*Assise sur ma grande chaise*," },
    { question: "Quelles batailles le sonnet sur les morts de 1792 rappelle-t-il ?", options: ["Austerlitz et Iéna", "Sedan et Metz", "Valmy et Fleurus"], answer: 2, page: 71, proof: "Morts de *Valmy*, Morts de *Fleurus*, Morts d'Italie," },
    { question: "Dans « Sensation », à quel moment le poète marchera-t-il ?", options: ["Par les matins gris d'hiver", "Par les soirs bleus d'été", "Par les nuits d'automne"], answer: 1, page: 74, proof: "Par les *soirs bleus d'été*, j'irai dans les sentiers," },
    { question: "Qui fait danser les pendus ?", options: ["Messire Belzébuth", "Le bourreau", "Le vent d'hiver"], answer: 0, page: 75, proof: "*Messire Belzebuth* tire par la cravate" },
    { question: "Quel âge a le héros de « Roman » ?", options: ["Quinze ans", "Vingt ans", "Dix-sept ans"], answer: 2, page: 78, proof: "On n'est pas sérieux, quand on a *dix-sept ans*." },
    { question: "Dans « Roman », jusqu'à quand le jeune homme est-il « loué » ?", options: ["Jusqu'au mois d'août", "Jusqu'à l'hiver", "Jusqu'à la rentrée"], answer: 0, page: 79, proof: "Vous êtes amoureux. Loué *jusqu'au mois d'août*." },
    { question: "Dans « Rages de Césars », que voulait souffler l'Empereur ?", options: ["La victoire", "La Liberté", "La République des poètes"], answer: 1, page: 81, proof: "Il s'était dit : « Je vais souffler *la Liberté*" },
    { question: "Dans « Le Mal », quand Dieu se réveille-t-il ?", options: ["Quand les canons tonnent", "Quand le roi prie", "Quand des mères en deuil lui donnent un sou"], answer: 2, page: 82, proof: "Et se réveille, *quand des mères*, ramassées" },
    { question: "À quelle fleur Ophélie est-elle comparée ?", options: ["Une rose", "Un grand lys", "Un nénuphar"], answer: 1, page: 83, proof: "blanche Ophélia flotte comme *un grand lys*," },
    { question: "Comment se termine « Le Châtiment de Tartufe » ?", options: ["Tartufe est mis à nu", "Tartufe est arrêté", "Tartufe s'enfuit"], answer: 0, page: 86, proof: "*Tartufe était nu* du haut jusques en bas!" },
    { question: "Où se déroule « À la musique » ?", options: ["Place de la Gare, à Charleville", "Au jardin du Luxembourg", "Sur le quai de Douai"], answer: 0, page: 87, proof: "*Place de la Gare, à Charleville*." },
    { question: "À qui le Forgeron parle-t-il ?", options: ["À Napoléon III", "À Louis XVI", "À Robespierre"], answer: 1, page: 90, proof: "Le Forgeron parlait *à Louis Seize*, un jour" },
    { question: "Que jette le Forgeron au front du roi ?", options: ["Son marteau", "De la boue", "Le bonnet rouge"], answer: 2, page: 97, proof: "Terrible, lui jeta *le bonnet rouge* au front !" },
    { question: "Dans « Soleil et chair », en qui le poète dit-il croire ?", options: ["En Vénus", "En la science", "En Apollon"], answer: 0, page: 100, proof: "Chair, Marbre, Fleur, *Vénus*, c'est en toi que je crois!" },
    { question: "Où le dormeur du val a-t-il les pieds ?", options: ["Dans la rivière", "Dans les glaïeuls", "Sur une pierre"], answer: 1, page: 105, proof: "Les pieds *dans les glaïeuls*, il dort." },
    { question: "Dans « Au Cabaret-Vert », dans quelle ville le poète entre-t-il ?", options: ["Charleville", "Bruxelles", "Charleroi"], answer: 2, page: 106, proof: "J'entrais *à Charleroi*," },
    { question: "Qu'est-ce que « L'Éclatante Victoire de Sarrebrück » prétend décrire ?", options: ["Une gravure coloriée", "Une statue", "Une lettre de soldat"], answer: 0, page: 108, proof: "(*Gravure belge* brillamment coloriée, se vend à Charleroi" },
    { question: "De quelle couleur est le wagon de « Rêvé pour l'hiver » ?", options: ["Bleu", "Rose", "Vert"], answer: 1, page: 110, proof: "L'hiver, nous irons dans un petit wagon *rose*" },
    { question: "En quel bois le buffet est-il ?", options: ["En noyer", "En sapin", "En chêne"], answer: 2, page: 111, proof: "C'est un large buffet sculpté ; le *chêne* sombre," },
  ],
  quotes: [
    { start: "On n'est pas sérieux,", end: "quand on a dix-sept ans.", page: 78, theme: "Jeunesse", use: "Pour la jeunesse et le regard amusé du poète sur lui-même." },
    { start: "Et j'irai loin, bien loin,", end: "comme un bohémien", page: 74, theme: "Liberté", use: "Pour l'appel du départ, dit au futur." },
    { start: "Je m'en allais, les poings", end: "dans mes poches crevées", page: 112, theme: "Liberté", use: "Pour le poète vagabond, pauvre et libre." },
    { start: "Mon auberge était", end: "à la Grande-Ourse", page: 112, theme: "Liberté", use: "Pour l'alliance du quotidien et du ciel." },
    { start: "Tranquille.", end: "Il a deux trous rouges au côté droit.", page: 105, theme: "Guerre", use: "Pour la chute : la mort n'apparaît qu'à la fin." },
    { start: "Nature!", end: "ô toi qui fis ces hommes saintement!", page: 82, theme: "Guerre", use: "Pour la nature opposée à la violence des hommes." },
    { start: "Nous sommes Ouvriers, Sire !", end: "Ouvriers !", page: 96, theme: "Révolte", use: "Pour la fierté du peuple face au roi." },
    { start: "A genoux, cinq petits, — misère ! —", end: "Regardent le boulanger faire", page: 33, theme: "Révolte", use: "Pour la misère des enfants, sans discours." },
    { start: "Voici plus de mille ans que la triste Ophélie", end: "Passe, fantôme blanc, sur le long fleuve noir", page: 83, theme: "Rêve", use: "Pour la reprise d'un personnage de Shakespeare." },
    { start: "Si les temps revenaient,", end: "les temps qui sont venus!", page: 101, theme: "Rêve", use: "Pour le désir d'un monde antique retrouvé." },
  ],
  oral: [
    {
      question: "En quoi ce recueil est-il celui d'une émancipation ?",
      hints: [
        { label: "Partir.", text: "Le marcheur quitte la ville et la famille.", page: 112 },
        { label: "Se révolter.", text: "Le pouvoir impérial est ridiculisé.", page: 81 },
        { label: "Écrire autrement.", text: "La beauté traditionnelle est renversée.", page: 70 },
      ],
    },
    {
      question: "Comment Rimbaud parle-t-il de la guerre ?",
      hints: [
        { label: "Par le tableau.", text: "Un paysage paisible cache un soldat mort.", page: 105 },
        { label: "Par l'accusation.", text: "Le massacre est opposé à l'indifférence du roi et de Dieu.", page: 82 },
        { label: "Par la caricature.", text: "La victoire devient une image de propagande grotesque.", page: 108 },
      ],
    },
    {
      question: "Quelle place les plaisirs simples ont-ils dans le recueil ?",
      hints: [
        { label: "Manger.", text: "Le jambon et la bière au cabaret.", page: 106 },
        { label: "Se souvenir.", text: "Le vieux buffet garde des histoires.", page: 111 },
        { label: "Marcher.", text: "La sensation naît du contact avec la nature.", page: 74 },
      ],
    },
    {
      question: "Rimbaud est-il seulement un provocateur ?",
      hints: [
        { label: "Provocateur.", text: "Tartufe est déshabillé de force.", page: 86 },
        { label: "Compatissant.", text: "Les enfants affamés sont regardés avec tendresse.", page: 33 },
        { label: "Rêveur.", text: "Ophélie flotte dans un chant mélancolique.", page: 83 },
      ],
    },
  ],
  sheet: {
    story:
      "À l'automne 1870, Rimbaud, seize ans, recopie 22 poèmes à Douai pour le poète Paul Demeny. On y trouve l'amour naissant, la fugue, la satire des bourgeois et la colère contre la guerre et l'Empire.",
    people: [
      { name: "Le poète vagabond", text: "libre, pauvre, rêveur" },
      { name: "L'Empereur", text: "Napoléon III, caricaturé" },
      { name: "Le Forgeron", text: "la voix du peuple révolutionnaire" },
      { name: "Ophélie", text: "figure de la folie et du rêve" },
    ],
    themes: [
      { name: "La liberté", text: "la route, la nature, la fugue" },
      { name: "La révolte", text: "le pouvoir, la guerre, l'Église" },
      { name: "La moquerie", text: "les bourgeois, la beauté officielle" },
      { name: "La sensation", text: "le corps, la nourriture, la nature" },
    ],
    quotes: [0, 2, 4, 6, 3],
    passages: [
      { name: "Vénus anadyomène", page: 70 },
      { name: "Le Dormeur du val", page: 105 },
      { name: "Ma Bohème", page: 112 },
    ],
  },
  article: {
    slug: "bac-francais-2027-oeuvres-au-programme-pdf",
    label: "Lire notre page sur les œuvres au programme en 2027",
  },
  checked: "2026-12-30",
};
