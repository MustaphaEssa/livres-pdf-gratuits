// Corneille, « Le Menteur » : pages du tome IV des Œuvres (édition Marty-Laveaux), pièce p. 81 à 155.
import type { StudyPath } from "./study-paths";

export const LE_MENTEUR: StudyPath = {
  bookSlug: "uvres-de-p-corneille-tome-04",
  title: "Le Menteur",
  author: "Pierre Corneille",
  year: 1644,
  exam: "Bac de français 2027",
  theme: "Mensonge et comédie",
  source: {
    label: "programme de français 2027 (Bulletin officiel)",
    url: "https://www.education.gouv.fr/bo/2025/Hebdo30/MENE2518792N",
  },
  metaTitle: "Le Menteur de Corneille : réviser pour le bac",
  metaDescription:
    "Le Menteur scène par scène pour le bac 2027 : planning de lecture, quiz de 20 questions avec la page, citations, entraînement à l'oral et fiche à imprimer.",
  lead: "Lisez la comédie, vérifiez que vous avez suivi les mensonges de Dorante et entraînez-vous pour l'oral. Chaque réponse renvoie à la bonne page.",
  unit: { one: "Scène", many: "Scènes" },
  unitNames: [
    "I, 1", "I, 2", "I, 3", "I, 4", "I, 5", "I, 6",
    "II, 1", "II, 2", "II, 3", "II, 4", "II, 5", "II, 6", "II, 7", "II, 8",
    "III, 1", "III, 2", "III, 3", "III, 4", "III, 5", "III, 6",
    "IV, 1", "IV, 2", "IV, 3", "IV, 4", "IV, 5", "IV, 6", "IV, 7", "IV, 8", "IV, 9",
    "V, 1", "V, 2", "V, 3", "V, 4", "V, 5", "V, 6", "V, 7",
  ],
  chapterPages: [
    81, 83, 84, 86, 87, 91,
    96, 97, 99, 102, 103, 106, 107, 108,
    111, 113, 114, 116, 116, 121,
    124, 126, 127, 128, 131, 131, 132, 134, 136,
    140, 141, 142, 145, 146, 149, 154,
  ],
  lastPage: 155,
  parts: [
    {
      title: "Acte I : le héros inventé",
      from: 1,
      to: 6,
      summary:
        "Dorante, qui arrive de Poitiers où il étudiait le droit, rencontre deux jeunes femmes aux Tuileries. Il se fait passer pour un soldat revenu d'Allemagne, puis s'attribue une fête magnifique sur l'eau.",
      points: [
        "Il croit que celle qui lui plaît s'appelle Lucrèce : c'est en fait Clarice.",
        "Son valet Cliton, stupéfait, commente chaque mensonge.",
        "Alcippe, amoureux de Clarice, devient jaloux.",
      ],
    },
    {
      title: "Acte II : le faux mariage",
      from: 7,
      to: 14,
      summary:
        "Géronte veut marier son fils à Clarice. Pour l'éviter, Dorante raconte qu'il a déjà dû épouser à Poitiers une certaine Orphise, après un coup de pistolet parti tout seul.",
      points: [
        "Clarice demande à son amie Lucrèce d'écrire à Dorante pour le voir à la fenêtre.",
        "Alcippe accuse Clarice puis provoque Dorante en duel.",
        "Le récit du mariage est si précis que Géronte le croit.",
      ],
    },
    {
      title: "Acte III : la nuit à la fenêtre",
      from: 15,
      to: 20,
      summary:
        "Philiste réconcilie les deux rivaux et détrompe Alcippe. La nuit, Clarice parle à Dorante sous le nom de Lucrèce. Elle lui jette ses mensonges au visage.",
      points: [
        "Dorante continue à mentir même quand il est pris.",
        "Cliton lui rappelle qu'un menteur n'est plus cru.",
        "La confusion entre les deux jeunes femmes se renforce.",
      ],
    },
    {
      title: "Acte IV : les mensonges s'enchaînent",
      from: 21,
      to: 29,
      summary:
        "Dorante prétend avoir tué Alcippe, qui apparaît aussitôt bien vivant. Il invente une grossesse à Orphise, et se trompe sur le nom de son beau-père. Lucrèce, méfiante, commence pourtant à l'aimer.",
      points: [
        "Le mensonge demande de la mémoire.",
        "La servante Sabine reçoit de l'argent et porte la lettre.",
        "Lucrèce dit avoir lu le billet par simple curiosité.",
      ],
    },
    {
      title: "Acte V : la vérité et le mariage",
      from: 30,
      to: 36,
      summary:
        "Philiste détrompe Géronte, qui fait à son fils de terribles reproches sur l'honneur. Dorante avoue qu'il aime Lucrèce. Le dénouement unit Dorante à Lucrèce et Alcippe à Clarice.",
      points: [
        "Géronte oppose la noblesse du sang à la vertu.",
        "Dorante change encore d'avis en découvrant qui est Lucrèce.",
        "Le menteur s'en sort sans être puni.",
      ],
    },
  ],
  quiz: [
    { question: "Qu'est-ce que Dorante vient d'abandonner au début de la pièce ?", options: ["L'armée", "Ses études de droit", "Le commerce"], answer: 1, page: 81, proof: "Et j'ai fait banqueroute à *ce fatras de lois*." },
    { question: "Où se passe le début de la comédie ?", options: ["Aux Tuileries", "Au Louvre", "Sur la place Royale"], answer: 0, page: 81, proof: "Mais puisque nous voici dedans *les Tuileries*," },
    { question: "Comment Dorante peut-il aborder la jeune femme ?", options: ["Elle perd un gant", "Elle lui demande son chemin", "Elle fait un faux pas"], answer: 2, page: 84, proof: "CLARICE, *faisant un faux pas*, et comme se laissant choir." },
    { question: "De quelles guerres Dorante se vante-t-il de revenir ?", options: ["D'Espagne", "D'Allemagne", "D'Italie"], answer: 1, page: 85, proof: "Depuis que j'ai quitté les guerres *d'Allemagne*," },
    { question: "D'où Dorante vient-il réellement ?", options: ["De Poitiers", "De Tours", "De Rouen"], answer: 0, page: 85, proof: "Vous venez de *Poitiers*, ou je me donne au diable;" },
    { question: "Selon le cocher, comment s'appelle la plus belle ?", options: ["Clarice", "Isabelle", "Lucrèce"], answer: 2, page: 86, proof: "Elle loge à la Place, et son nom est *Lucrèce*.»" },
    { question: "Combien de bateaux Dorante prétend-il avoir pris pour sa fête ?", options: ["Deux", "Cinq", "Douze"], answer: 1, page: 90, proof: "J'avois pris *cinq bateaux* pour mieux tout ajuster;" },
    { question: "Combien de plats dit-il avoir fait servir ?", options: ["Douze", "Six", "Vingt"], answer: 0, page: 91, proof: "On servit *douze plats*, et qu'on fit six services," },
    { question: "Quelle ruse Isabelle propose-t-elle à Clarice ?", options: ["Se déguiser en servante", "Faire semblant d'être mariée", "Faire écrire Lucrèce à sa place"], answer: 2, page: 98, proof: "*Qu'elle écrive à Dorante*, et lui fasse paroître" },
    { question: "Qui Géronte veut-il faire épouser à son fils ?", options: ["Lucrèce", "Clarice", "Orphise"], answer: 1, page: 104, proof: "Je la connois assez: *Clarice* est belle et sage" },
    { question: "Quel nom Dorante donne-t-il à sa prétendue femme ?", options: ["Orphise", "Julie", "Daphné"], answer: 0, page: 105, proof: "*Orphise*; et son père, Armédon." },
    { question: "Dans son récit, qu'est-ce qui le trahit dans la chambre ?", options: ["Un chien", "Une toux", "Sa montre qui sonne"], answer: 2, page: 105, proof: "Le bonhomme partoit quand *ma montre sonna*;" },
    { question: "Dorante raconte à Cliton qu'il a eu le dessus sur Alcippe. Comment ?", options: ["D'un coup de pistolet", "De deux coups d'épée", "À coups de bâton"], answer: 1, page: 126, proof: "Et le perçant à jour de *deux coups d'estocade*" },
    { question: "Quel remède miraculeux Dorante invoque-t-il ensuite ?", options: ["La poudre de sympathie", "Un baume d'Orient", "Une eau de jouvence"], answer: 0, page: 127, proof: "Que nomment nos guerriers *poudre de sympathie*?" },
    { question: "Quelle langue Dorante prétend-il connaître parfaitement ?", options: ["Le grec", "L'arabe", "L'hébreu"], answer: 2, page: 128, proof: "*L'hébreu? parfaitement*: J'ai dix langues, Cliton," },
    { question: "Quelle raison donne-t-il pour ne pas faire venir sa « femme » ?", options: ["Elle est malade", "Elle est enceinte", "Son père est mort"], answer: 1, page: 129, proof: "Elle est grosse. GÉRONTE. Elle est grosse! DORANTE. *Et de plus de six mois*." },
    { question: "Que donne Dorante à Sabine pour gagner son aide ?", options: ["Des pistoles", "Un bijou de famille", "Une promesse de mariage"], answer: 0, page: 133, proof: "C'est un homme qui fait litière de *pistoles*;" },
    { question: "Quelle question Géronte, furieux, pose-t-il à son fils ?", options: ["« Êtes-vous marié ? »", "« Êtes-vous soldat ? »", "« Êtes-vous gentilhomme ? »"], answer: 2, page: 142, proof: "*Êtes-vous gentilhomme?*" },
    { question: "Quelle femme Dorante déclare-t-il finalement aimer ?", options: ["Clarice", "Lucrèce", "Isabelle"], answer: 1, page: 153, proof: "Il faut vous dire vrai, *je n'aime que Lucrèce*." },
    { question: "Qui a le dernier mot de la pièce ?", options: ["Cliton", "Géronte", "Dorante"], answer: 0, page: 155, proof: "*CLITON*, seul. Comme en sa propre fourbe un menteur s'embarrasse!" },
  ],
  quotes: [
    { start: "A la fin j'ai quitté", end: "la robe pour l'épée:", page: 81, theme: "Apparences", use: "Pour l'ouverture : Dorante change de costume et de rôle." },
    { start: "Paris semble à mes yeux", end: "un pays de romans.", page: 103, theme: "Apparences", use: "Pour le décor propice à l'illusion." },
    { start: "Oh! l'utile secret", end: "que mentir à propos!", page: 107, theme: "Mensonge", use: "Pour la joie du menteur, qui en fait un art." },
    { start: "Quand un menteur la dit,", end: "En passant par sa bouche elle perd son crédit.", page: 122, theme: "Mensonge", use: "Pour la conséquence : la vérité n'est plus crue." },
    { start: "Il faut bonne mémoire", end: "après qu'on a menti.", page: 131, theme: "Mensonge", use: "Pour le comique du menteur qui s'embrouille." },
    { start: "Les gens que vous tuez", end: "se portent assez bien.", page: 127, theme: "Comique", use: "Pour l'ironie de Cliton devant le faux mort." },
    { start: "Un menteur est toujours", end: "prodigue de serments.", page: 118, theme: "Comique", use: "Pour la lucidité de Clarice." },
    { start: "Il ment quand il le dit,", end: "et ne le fut jamais.", page: 143, theme: "Honneur", use: "Pour la leçon du père sur la noblesse." },
    { start: "La façon de donner vaut mieux", end: "que ce qu'on donne.", page: 83, theme: "Honneur", use: "Pour les codes de la galanterie parisienne." },
    { start: "Par un si rare exemple", end: "apprenez à mentir.", page: 155, theme: "Comique", use: "Pour la fin : la comédie ne punit pas le menteur." },
  ],
  oral: [
    {
      question: "Pourquoi Dorante ment-il ?",
      hints: [
        { label: "Pour séduire.", text: "Un soldat plaît mieux qu'un étudiant.", page: 92 },
        { label: "Pour échapper.", text: "Le faux mariage évite celui voulu par son père.", page: 107 },
        { label: "Par plaisir.", text: "Il aime étonner ceux qui croient savoir.", page: 93 },
      ],
    },
    {
      question: "Le menteur est-il un artiste ?",
      hints: [
        { label: "Il invente.", text: "La fête sur l'eau est un récit plein de détails.", page: 90 },
        { label: "Cliton l'admire.", text: "Il le verrait bien écrire des romans.", page: 93 },
        { label: "Il improvise.", text: "Il change de nom de beau-père et se justifie aussitôt.", page: 130 },
      ],
    },
    {
      question: "La comédie condamne-t-elle le mensonge ?",
      hints: [
        { label: "Oui.", text: "Géronte parle d'honneur avec gravité.", page: 143 },
        { label: "Non.", text: "Le dénouement récompense Dorante par un mariage.", page: 154 },
        { label: "Ambiguïté.", text: "La dernière réplique invite à apprendre à mentir.", page: 155 },
      ],
    },
    {
      question: "Quel rôle joue Cliton ?",
      hints: [
        { label: "Témoin.", text: "Il nomme « menteries » les rêveries de son maître.", page: 92 },
        { label: "Dupe aussi.", text: "Il a cru lui-même l'histoire du mariage.", page: 107 },
        { label: "Voix du public.", text: "Il conclut la pièce.", page: 155 },
      ],
    },
  ],
  sheet: {
    story:
      "Dorante, étudiant arrivé de Poitiers, ment pour séduire une femme qu'il croit nommée Lucrèce, puis pour éviter un mariage voulu par son père. Les mensonges s'accumulent et se découvrent, mais il finit par épouser la vraie Lucrèce.",
    people: [
      { name: "Dorante", text: "menteur brillant et improvisateur" },
      { name: "Cliton", text: "son valet, lucide et comique" },
      { name: "Géronte", text: "le père, attaché à l'honneur" },
      { name: "Clarice et Lucrèce", text: "deux amies que Dorante confond" },
    ],
    themes: [
      { name: "Le mensonge", text: "récits inventés, mémoire, serments" },
      { name: "Les apparences", text: "Paris, la mode, les noms" },
      { name: "L'honneur", text: "le reproche du père" },
      { name: "Le langage", text: "le récit comme spectacle" },
    ],
    quotes: [0, 2, 3, 5, 9],
    passages: [
      { name: "La fête sur l'eau", page: 90 },
      { name: "Le récit du faux mariage", page: 105 },
      { name: "Le père et l'honneur", page: 142 },
    ],
  },
  article: {
    slug: "bac-francais-2027-oeuvres-au-programme-pdf",
    label: "Lire notre page sur les œuvres au programme en 2027",
  },
  checked: "2026-12-30",
};
