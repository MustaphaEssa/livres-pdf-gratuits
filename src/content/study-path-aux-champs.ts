// Maupassant, « Aux champs » (1882) : nouvelle du recueil « Contes de la bécasse », pages 46 à 51 du PDF du site.
import type { StudyPath } from "./study-paths";

export const AUX_CHAMPS: StudyPath = {
  bookSlug: "contes-de-la-becasse",
  title: "Aux champs",
  author: "Guy de Maupassant",
  year: 1882,
  exam: "Lycée marocain, tronc commun",
  theme: "La nouvelle réaliste",
  source: {
    label: "œuvres au programme du lycée marocain",
    url: "https://www.profziani.com/les-textes-des-oeuvres-au-programme-du-lycee.html",
  },
  metaTitle: "Aux champs de Maupassant : réviser la nouvelle réaliste",
  metaDescription:
    "Aux champs en quatre moments : planning de lecture, quiz de 20 questions avec la page, citations, analyse, sujets avec plan et fiche à imprimer.",
  lead: "Lisez la nouvelle de Maupassant, vérifiez que vous avez suivi l'histoire des Tuvache et des Vallin, et entraînez-vous à défendre votre avis. Chaque réponse renvoie à la bonne page.",
  unit: { one: "Moment", many: "Moments" },
  unitStarts: [
    "Les deux chaumières étaient côte à côte",
    "Ils étaient là, en train de fendre du bois",
    "On n'entendit plus du tout parler du petit Jean Vallin.",
    "Il prenait vingt et un ans",
  ],
  chapterPages: [46, 47, 49, 50],
  lastPage: 51,
  parts: [
    {
      title: "Deux familles voisines",
      from: 1,
      to: 1,
      summary:
        "Deux familles de paysans pauvres, les Tuvache et les Vallin, vivent côte à côte avec quatre enfants chacune. Une jeune femme riche, Mme Henri d'Hubières, qui n'a pas d'enfants, s'arrête en voiture, embrasse le plus petit des Tuvache et revient tous les jours avec des friandises.",
      points: [
        "Les deux familles sont présentées comme presque identiques.",
        "La pauvreté est montrée par la nourriture et le travail.",
        "La visiteuse agit comme une personne habituée à obtenir ce qu'elle veut.",
      ],
    },
    {
      title: "La proposition d'adoption",
      from: 2,
      to: 2,
      summary:
        "Les d'Hubières proposent aux Tuvache d'adopter Charlot, contre une rente. La mère refuse avec colère : on ne vend pas son enfant. Ils vont alors chez les Vallin, qui hésitent, discutent le montant et acceptent de laisser partir Jean pour cent vingt francs par mois.",
      points: [
        "La même offre reçoit deux réponses opposées.",
        "Les Vallin négocient comme pour une vente.",
        "Le maire et un voisin servent de témoins.",
      ],
    },
    {
      title: "Des années de reproches",
      from: 3,
      to: 3,
      summary:
        "Les Vallin vivent à l'aise grâce à la pension. La mère Tuvache les insulte sans cesse et répète qu'elle n'a pas vendu son fils. Charlot grandit avec cette idée et se croit supérieur à ses camarades. La pauvreté des Tuvache nourrit leur colère.",
      points: [
        "La fierté des Tuvache se mêle à la jalousie.",
        "Les insultes se répètent pendant des années.",
        "Charlot est élevé dans l'idée qu'il vaut mieux parce qu'il n'a pas été vendu.",
      ],
    },
    {
      title: "Le retour de Jean",
      from: 4,
      to: 4,
      summary:
        "Jean revient, à vingt et un ans, en belle voiture, bien habillé, avec une chaîne de montre en or. Charlot, resté pauvre, reproche à ses parents de ne pas l'avoir laissé partir. Il les traite de manants et disparaît dans la nuit.",
      points: [
        "La réussite de Jean renverse le jugement moral du début.",
        "Le fils « gardé » devient le fils perdu.",
        "La fin est brutale et ne donne aucune leçon explicite.",
      ],
    },
  ],
  quiz: [
    { question: "Où se trouvent les deux chaumières ?", options: ["Au pied d'une colline", "Au bord de la mer", "Au centre d'une grande ville"], answer: 0, proof: "côte à côte, *au pied d'une colline*", page: 46 },
    { question: "Combien d'enfants chaque ménage a-t-il ?", options: ["Deux", "Quatre", "Six"], answer: 1, proof: "Chaque ménage *en avait quatre*.", page: 46 },
    { question: "Quelle famille a trois filles et un garçon ?", options: ["Les Vallin", "Les d'Hubières", "Les Tuvache"], answer: 2, proof: "par les *Tuvache*, qui avaient trois filles et un garçon", page: 46 },
    { question: "Qu'est-ce qui était une fête le dimanche ?", options: ["Un peu de viande au pot", "Un gâteau", "Du vin"], answer: 0, proof: "*Un peu de viande au pot-", page: 47 },
    { question: "Comment s'appelle la visiteuse ?", options: ["Mme d'Avancelles", "Mme Henri d'Hubières", "Mme Tuvache"], answer: 1, proof: "Elle s'appelait *Mme Henri d'Hubières*.", page: 47 },
    { question: "Quel enfant la jeune femme embrasse-t-elle la première fois ?", options: ["L'aîné des Vallin", "Une petite fille", "Un des deux derniers, celui des Tuvache"], answer: 2, proof: "prit un des deux derniers, celui des *Tuvache*", page: 47 },
    { question: "Qu'apporte Mme d'Hubières quand elle revient tous les jours ?", options: ["Des friandises et des sous", "Des vêtements", "Des livres"], answer: 0, proof: "les poches pleines *de friandises et de sous*.", page: 47 },
    { question: "Quelle somme Charlot recevrait-il à sa majorité s'il ne répondait pas aux soins ?", options: ["Mille francs", "Vingt mille francs", "Cent francs"], answer: 1, proof: "une somme de *vingt mille francs*", page: 48 },
    { question: "Quelle rente les d'Hubières proposent-ils d'abord aux parents ?", options: ["Vingt francs par mois", "Cinq cents francs par mois", "Cent francs par mois"], answer: 2, proof: "une rente de *cent francs par mois*.", page: 48 },
    { question: "Comment la mère Tuvache réagit-elle à l'offre ?", options: ["Elle est furieuse", "Elle accepte aussitôt", "Elle demande à réfléchir un mois"], answer: 0, proof: "La fermière s'était levée, *toute furieuse*.", page: 48 },
    { question: "Que répond le père Vallin à sa femme ?", options: ["C'est une honte", "C'est point méprisable", "Jamais de la vie"], answer: 1, proof: "J'dis qu'c'est *point méprisable*.", page: 49 },
    { question: "Quelle rente les Vallin obtiennent-ils finalement ?", options: ["Cent francs", "Deux cents francs", "Cent vingt francs"], answer: 2, proof: "i nous faut *cent vingt francs*.", page: 49 },
    { question: "À quoi l'enfant emporté est-il comparé ?", options: ["À un bibelot désiré d'un magasin", "À un petit prince", "À un oiseau"], answer: 0, proof: "comme on emporte *un bibelot", page: 49 },
    { question: "Où les Vallin touchent-ils leur argent ?", options: ["À la poste", "Chez le notaire", "Chez le curé"], answer: 1, proof: "toucher leurs cent vingt francs *chez le notaire*", page: 49 },
    { question: "Que crie la mère Tuvache à son fils ?", options: ["Tu es un bon à rien", "Va-t'en", "Je ne t'ai pas vendu"], answer: 2, proof: "*J'tai pas vendu*, mé, j't'ai pas vendu, mon p'tiot.", page: 49 },
    { question: "Quel âge a Charlot quand il se juge supérieur à ses camarades ?", options: ["Dix-huit ans", "Dix ans", "Trente ans"], answer: 0, proof: "Charlot, qui prenait *dix-huit ans*", page: 49 },
    { question: "Que porte le jeune monsieur qui descend de la voiture ?", options: ["Un uniforme", "Une chaîne de montre en or", "Une blouse bleue"], answer: 1, proof: "avec une *chaîne de montre en or*", page: 50 },
    { question: "Chez qui le jeune homme entre-t-il ?", options: ["Chez les Tuvache", "Chez le maire", "Chez les Vallin"], answer: 2, proof: "Et il entra comme chez lui dans la masure *des Vallin*.", page: 50 },
    { question: "Que reproche Charlot à ses parents ?", options: ["De ne pas l'avoir laissé partir", "De l'avoir vendu", "De l'avoir envoyé à l'armée"], answer: 0, proof: "d'être *sacrifié* comme ça.", page: 50 },
    { question: "Comment Charlot quitte-t-il ses parents ?", options: ["En les embrassant", "En criant « Manants, va ! »", "En laissant une lettre"], answer: 1, proof: "*Manants, va!*", page: 51 },
  ],
  quotes: [
    { start: "Les deux paysans besognaient dur", end: "sur la terre inféconde pour élever tous leurs petits.", theme: "Pauvreté", use: "Pour le réalisme : le travail et la misère dès le début.", page: 46 },
    { start: "Il faut que je les embrasse!", end: "Oh! comme je voudrais en avoir un", theme: "Désir d'enfant", use: "Pour le manque qui pousse Mme d'Hubières à agir.", page: 47 },
    { start: "Vous voulez que j'vous vendions Charlot?", end: "Ah! mais non", theme: "Refus", use: "Pour l'indignation de la mère Tuvache.", page: 48 },
    { start: "c'est pas des choses qu'on", end: "d'mande à une mère, ça!", theme: "Refus", use: "Pour le langage paysan et l'honneur maternel.", page: 48 },
    { start: "J'dis qu'c'est", end: "point méprisable.", theme: "Argent", use: "Pour la façon prudente dont le père Vallin accepte.", page: 49 },
    { start: "comme on emporte un bibelot", end: "désiré d'un magasin.", theme: "Argent", use: "Pour l'enfant traité comme un objet acheté.", page: 49 },
    { start: "J'vends pas m's éfants, mé.", end: "J'sieus pas riche, mais vends pas m's éfants.", theme: "Fierté", use: "Pour la morale affichée des Tuvache.", page: 49 },
    { start: "La fureur inapaisable des Tuvache,", end: "restés misérables, venait de là.", theme: "Jalousie", use: "Pour l'explication du narrateur : la colère vient de l'argent.", page: 49 },
    { start: "Des parents comme vous ça fait", end: "l'malheur des éfants.", theme: "Reproche", use: "Pour le renversement final.", page: 50 },
    { start: "J'aimerais mieux n'être point né", end: "que d'être c'que j'suis.", theme: "Reproche", use: "Pour la violence du désespoir de Charlot.", page: 50 },
  ],
  oral: [
    {
      question: "Qui a eu raison, les Tuvache ou les Vallin ?",
      hints: [
        { label: "Le refus.", text: "La mère Tuvache défend l'idée qu'un enfant ne se vend pas.", page: 48 },
        { label: "L'intérêt.", text: "Les Vallin discutent le prix avant d'accepter.", page: 49 },
        { label: "Le résultat.", text: "Charlot reproche à ses parents son propre sort.", page: 50 },
      ],
    },
    {
      question: "Comment Maupassant montre-t-il la pauvreté ?",
      hints: [
        { label: "Le travail.", text: "La terre est inféconde et les paysans besognent dur.", page: 46 },
        { label: "Les repas.", text: "Pain trempé, pommes de terre ; la viande est une fête.", page: 47 },
        { label: "La suite.", text: "Charlot reste seul à peiner pour nourrir sa mère et ses sœurs.", page: 50 },
      ],
    },
    {
      question: "Quel portrait Maupassant fait-il de Mme d'Hubières ?",
      hints: [
        { label: "L'élan.", text: "Elle saute de la voiture et embrasse l'enfant.", page: 47 },
        { label: "Le caractère.", text: "Femme volontaire et gâtée, qui ne veut jamais attendre.", page: 48 },
        { label: "L'achat.", text: "Elle emporte l'enfant comme un objet désiré.", page: 49 },
      ],
    },
    {
      question: "Pourquoi la fin est-elle surprenante ?",
      hints: [
        { label: "L'attente.", text: "La mère qui refuse passe pour la bonne mère.", page: 49 },
        { label: "Le coup de théâtre.", text: "Jean revient riche.", page: 50 },
        { label: "La rupture.", text: "Charlot insulte ses parents et disparaît.", page: 51 },
      ],
    },
  ],
  sheet: {
    story:
      "Deux familles paysannes pauvres vivent côte à côte. Un couple riche sans enfant propose d'adopter un petit contre une rente : les Tuvache refusent, les Vallin acceptent. Vingt ans plus tard, Jean Vallin revient riche, et Charlot Tuvache, resté misérable, maudit ses parents et s'en va.",
    people: [
      { name: "Les Tuvache", text: "paysans qui refusent de « vendre » leur fils" },
      { name: "Les Vallin", text: "paysans qui acceptent la rente" },
      { name: "Mme d'Hubières", text: "femme riche, sans enfant" },
      { name: "Charlot", text: "le fils gardé, devenu amer" },
      { name: "Jean", text: "le fils adopté, devenu un monsieur" },
    ],
    themes: [
      { name: "L'argent", text: "rente, notaire, réussite" },
      { name: "La famille", text: "amour, devoir, rupture" },
      { name: "La pauvreté", text: "travail et misère paysanne" },
      { name: "La morale", text: "aucun choix n'est simple" },
    ],
    quotes: [0, 2, 5, 7, 9],
    passages: [
      { name: "La présentation des familles", page: 46 },
      { name: "La proposition d'adoption", page: 48 },
      { name: "Le retour de Jean", page: 50 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "Maupassant publie « Aux champs » en 1882 ; la nouvelle entre dans le recueil « Contes de la bécasse » en 1883. L'auteur, Normand, connaît bien le monde rural qu'il décrit.",
          "Disciple de Flaubert et proche de Zola, il écrit des récits réalistes : des gens ordinaires, des questions d'argent, un narrateur qui montre sans juger ouvertement.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Le récit est construit en miroir : deux chaumières, deux familles, deux réponses à la même offre, deux fils. Des blancs séparent les étapes et font passer les années.",
          "La chute arrive à la dernière page : le retour de Jean retourne la situation et oblige le lecteur à revoir son premier jugement.",
        ],
      },
      {
        title: "Écriture",
        paragraphs: [
          "Le narrateur emploie un vocabulaire qui rapproche les enfants d'animaux ou de produits : « marmaille », « gardeurs d'oies », « bibelot ». Cette dureté évite l'attendrissement.",
          "Les paysans parlent un français marqué par leur région (« éfants », « mé »). Les dialogues donnent au récit l'allure d'une scène prise sur le vif.",
        ],
      },
      {
        title: "Pour aller plus loin",
        paragraphs: [
          "La nouvelle ne tranche pas : le refus des Tuvache est digne mais devient orgueil ; l'acceptation des Vallin est intéressée mais profite à leur fils. Maupassant laisse le lecteur devant cette contradiction.",
          "On peut la rapprocher d'autres nouvelles de Maupassant où l'argent met à l'épreuve les sentiments, comme « La Parure » ou « Mon oncle Jules ».",
        ],
      },
    ],
    passages: [
      { title: "La marmaille", quote: "toute la marmaille grouillait du", comment: "Le nom « marmaille » et le verbe « grouillait » donnent une image de foule : les enfants ne sont pas encore des individus.", page: 46 },
      { title: "Le refus", quote: "Ah! mais non! Ce s'rait une abomination.", comment: "Les exclamations et la langue populaire font entendre une colère sincère.", page: 48 },
      { title: "La négociation", quote: "i nous faut cent vingt francs.", comment: "La mère Vallin marchande : la scène d'adoption prend la forme d'une vente.", page: 49 },
      { title: "L'enfant emporté", quote: "emporta le marmot hurlant", comment: "Le mot « marmot » et le cri de l'enfant contrastent avec la joie de la jeune femme.", page: 49 },
      { title: "La rupture", quote: "Et il disparut dans la nuit.", comment: "Une phrase très courte ferme le récit sans commentaire ni réconciliation.", page: 51 },
    ],
    questions: [
      { question: "En quoi Aux champs est-il une nouvelle réaliste ?", plan: ["Un milieu précis : la vie paysanne et la pauvreté.", "Des personnages ordinaires et leur langage.", "L'argent comme moteur de l'action."] },
      { question: "Fallait-il accepter l'offre des d'Hubières ? Discutez.", plan: ["Les raisons du refus : l'amour et la dignité.", "Les raisons d'accepter : l'avenir de l'enfant.", "Ce que la nouvelle montre : aucun choix n'est sans prix."] },
      { question: "Comment la construction en miroir sert-elle la chute ?", plan: ["Deux familles semblables au début.", "Deux choix qui les opposent.", "Deux fils dont les destins se comparent d'un coup."] },
    ],
  },
  checked: "2026-12-31",
};
