// Abbé Prévost, « Manon Lescaut » (1731) : PDF du site, texte complet en deux parties. Découpage en cinq étapes par nos soins.
import type { StudyPath } from "./study-paths";

export const MANON_LESCAUT: StudyPath = {
  bookSlug: "manon-lescaut",
  title: "Manon Lescaut",
  author: "Abbé Prévost",
  year: 1731,
  exam: "Sénégal, terminale",
  theme: "Le roman",
  source: {
    label: "programme de français de terminale mis en ligne par l'Office du bac (Sénégal)",
    url: "https://officedubac.sn/wp-content/uploads/2026/01/Programme_Francais_Tle_LS.pdf",
  },
  metaTitle: "Manon Lescaut de l'abbé Prévost : résumé, quiz et analyse",
  metaDescription:
    "Manon Lescaut étape par étape : résumé, quiz de 20 questions avec la page, citations, analyse, questions d'oral et fiche à imprimer.",
  lead: "Un jeune homme sage rencontre Manon et quitte tout pour elle : famille, études, honneur. Suivez-les d'Amiens à l'Amérique. Chaque réponse renvoie à la bonne page du livre.",
  unit: { one: "Étape", many: "Étapes" },
  unitNames: [
    "La rencontre et la première trahison",
    "De Saint-Sulpice à Chaillot",
    "Les prisons",
    "Le jeune G... M...",
    "L'exil en Amérique",
  ],
  chapterPages: [3, 16, 31, 46, 70],
  lastPage: 82,
  parts: [
    {
      title: "La rencontre",
      from: 1,
      to: 1,
      summary:
        "Le marquis qui raconte croise à Pacy un jeune homme en larmes, qui suit une prisonnière envoyée en Amérique. Deux ans plus tard, il le retrouve et l'écoute. Des Grieux avait dix-sept ans quand il a vu Manon descendre d'un coche à Amiens. Ils s'enfuient à Paris, mais Manon le trompe avec M. de B..., un homme riche, et le père du jeune homme le fait ramener chez lui.",
      points: [
        "Le récit commence presque par la fin : on sait que l'histoire tourne mal.",
        "C'est Des Grieux qui raconte : tout est vu par un homme amoureux.",
        "Dès le début, l'amour et l'argent sont liés.",
      ],
    },
    {
      title: "La rechute et le jeu",
      from: 2,
      to: 2,
      summary:
        "Des Grieux entre au séminaire de Saint-Sulpice. Après presque deux ans de séparation, Manon vient le voir : il repart aussitôt avec elle. Ils vivent à Chaillot, puis l'argent manque. Lescaut, le frère de Manon, apprend à Des Grieux à tricher au jeu. Volés par leurs domestiques, ils cherchent à tromper le vieux G... M...",
      points: [
        "Une seule visite suffit à effacer de longs mois d'efforts.",
        "Chaque perte d'argent pousse à une faute plus grave.",
        "Tiberge, l'ami fidèle, conseille et prête, sans être écouté.",
      ],
    },
    {
      title: "Les prisons",
      from: 3,
      to: 3,
      summary:
        "Le vieux G... M... les fait arrêter : Manon va à l'Hôpital, Des Grieux à Saint-Lazare. Il s'évade avec un pistolet et tire sur un domestique. Il réussit ensuite à faire sortir Manon, déguisée en homme. La nuit même, Lescaut est abattu dans la rue.",
      points: [
        "Le chevalier joue le repentir pour tromper le supérieur.",
        "Le sang coule pour la première fois.",
        "Les deux amants sont traités différemment : il est noble, elle ne l'est pas.",
      ],
    },
    {
      title: "Le jeune G... M...",
      from: 4,
      to: 4,
      summary:
        "Une nouvelle période calme commence. Mais le fils de G... M... tombe amoureux de Manon et lui offre une fortune. Les amants veulent lui prendre ses cadeaux, puis se venger. Ils sont arrêtés et conduits au Châtelet. Le père de Des Grieux obtient la liberté de son fils, et l'exil de Manon.",
      points: [
        "La même erreur se répète avec le fils, après le père.",
        "Manon aime Des Grieux, mais ne supporte pas d'être pauvre.",
        "La punition tombe surtout sur elle.",
      ],
    },
    {
      title: "L'Amérique",
      from: 5,
      to: 5,
      summary:
        "Des Grieux rompt avec son père et suit Manon jusqu'au Havre, puis au Nouvel Orléans. Ils vivent pauvres et heureux. Quand il veut l'épouser, le Gouverneur la destine à son neveu Synnelet. Duel, fuite dans le désert : Manon meurt d'épuisement. Il l'enterre de ses mains. Tiberge vient le chercher et le ramène en France.",
      points: [
        "Loin de l'argent, leur amour devient enfin simple.",
        "C'est au moment où ils veulent bien faire que tout s'écroule.",
        "La mort de Manon est racontée avec très peu de mots.",
      ],
    },
  ],
  quiz: [
    { question: "Où les prisonnières vont-elles être envoyées ?", options: ["En Amérique", "En Espagne", "À Lyon"], answer: 0, proof: "jusqu'au Havre-de-Grâce, *où nous les ferons embarquer pour l'Amérique*.", page: 3 },
    { question: "Quel âge a Des Grieux quand il rencontre Manon ?", options: ["Quinze ans", "Dix-sept ans", "Vingt ans"], answer: 1, proof: "*J'avais dix-sept ans*, et j'achevais mes études de philosophie à Amiens", page: 6 },
    { question: "D'où Manon descend-elle la première fois ?", options: ["D'un bateau", "D'un carrosse doré", "Du coche d'Arras"], answer: 2, proof: "nous vîmes arriver *le coche d'Arras*", page: 6 },
    { question: "Pourquoi Manon était-elle envoyée à Amiens ?", options: ["Pour être religieuse", "Pour se marier", "Pour travailler"], answer: 0, proof: "elle y était envoyée par ses parents *pour être religieuse*.", page: 7 },
    { question: "Qui sort par l'autre escalier ?", options: ["Lescaut", "M. de B...", "Tiberge"], answer: 1, proof: "jusqu'à ce que *M. de B... fût sorti par l'autre escalier*", page: 10 },
    { question: "Qui vient enlever Des Grieux pendant le souper ?", options: ["La police", "Des voleurs", "Les laquais de son père"], answer: 2, proof: "que je reconnus pour *les laquais de mon père*.", page: 11 },
    { question: "Que lui dit Manon au parloir du séminaire ?", options: ["Qu'elle mourra s'il ne lui rend pas son cœur", "Qu'elle se marie", "Qu'elle part en voyage"], answer: 0, proof: "*Je prétends mourir* répondit-elle, si vous ne me rendez votre coeur", page: 17 },
    { question: "Comment Des Grieux décrit-il le goût de Manon ?", options: ["Elle aime l'argent pour l'argent", "Il lui faut du plaisir et des passe-temps", "Elle aime la solitude"], answer: 1, proof: "C'était *du plaisir et des passe-temps* qu'il lui fallait.", page: 24 },
    { question: "Que découvrent-ils en rentrant un soir ?", options: ["Un incendie", "Le père de Des Grieux", "Le vol de leur argent"], answer: 2, proof: "La serrure de mon cabinet avait été forcée, *et mon argent enlevé*", page: 26 },
    { question: "Pour qui Des Grieux se fait-il passer devant le vieux G... M... ?", options: ["Le frère de Manon", "Son valet", "Son professeur"], answer: 0, proof: "aussi, *j'aime ma soeur Manon* comme un autre moi-même.", page: 30 },
    { question: "Où Des Grieux est-il enfermé après l'affaire du vieux G... M... ?", options: ["À la Bastille", "À Saint-Lazare", "Au Havre"], answer: 1, proof: "et moi traîné dans l'autre *à Saint-Lazare*.", page: 31 },
    { question: "Que montre-t-il au supérieur pour sortir ?", options: ["Une lettre", "De l'or", "Un pistolet"], answer: 2, proof: "*Un pistolet!* me dit-il. Quoi! mon fils, vous voulez m'ôter la vie", page: 38 },
    { question: "Comment meurt Lescaut ?", options: ["D'un coup de pistolet", "D'une maladie", "En duel contre Des Grieux"], answer: 0, proof: "C'est Lescaut, dit-il, *en lui lâchant un coup de pistolet*", page: 43 },
    { question: "Selon Des Grieux, que Manon ne peut-elle supporter ?", options: ["Les mensonges", "La pauvreté", "La campagne"], answer: 1, proof: "elle *ne pouvait supporter le nom de la pauvreté*.", page: 51 },
    { question: "Comment finit la dernière rencontre avec le père ?", options: ["Par un pardon", "Par un cadeau", "Par une rupture"], answer: 2, proof: "adieu, *père barbare et dénaturé*.", page: 70 },
    { question: "Que paie Des Grieux aux archers ?", options: ["Un écu par heure pour parler à Manon", "La liberté de Manon", "Un cheval"], answer: 0, proof: "Il ne vous coûtera qu'*un écu par heure*", page: 72 },
    { question: "À quoi ressemble la ville du Nouvel Orléans ?", options: ["À une grande ville", "À quelques pauvres cabanes", "À un fort de pierre"], answer: 1, proof: "n'était qu'*un assemblage de quelques pauvres cabanes*.", page: 75 },
    { question: "Qui est Synnelet ?", options: ["Un prêtre", "Un marin", "Le neveu du Gouverneur"], answer: 2, proof: "*Le Gouverneur avait un neveu, nommé Synnelet*", page: 77 },
    { question: "Avec quoi Des Grieux creuse-t-il surtout la tombe ?", options: ["Avec ses mains", "Avec une pelle", "Avec son chapeau"], answer: 0, proof: "j'en tirai moins de secours *que de mes mains*.", page: 81 },
    { question: "Qui vient chercher Des Grieux en Amérique ?", options: ["Son frère", "Tiberge", "M. de T..."], answer: 1, proof: "*en reconnaissant Tiberge* parmi ceux qui s'avançaient vers la ville.", page: 82 },
  ],
  quotes: [
    { start: "un contraste perpétuel", end: "de bons sentiments et d'actions mauvaises.", theme: "Morale", use: "Pour le portrait de Des Grieux, donné dès l'avis de l'auteur.", page: 2 },
    { start: "Je suis sûr qu'en me condamnant,", end: "vous ne pourrez pas vous empêcher de me plaindre.", theme: "Morale", use: "Pour montrer que le narrateur cherche notre pitié.", page: 6 },
    { start: "l'ascendant de ma destinée", end: "qui m'entraînait à ma perte", theme: "Destin", use: "Pour la passion présentée comme une force extérieure.", page: 7 },
    { start: "mon coeur n'a jamais cessé", end: "d'être à toi.", theme: "Passion", use: "Pour la scène du parloir à Saint-Sulpice.", page: 17 },
    { start: "La plupart des grands et des riches sont des sots:", end: "cela est clair à qui connaît un peu le monde.", theme: "Société", use: "Pour les excuses que Des Grieux se donne avant de tricher.", page: 21 },
    { start: "Jamais fille n'eut moins d'attachement", end: "qu'elle pour l'argent,", theme: "Argent", use: "Pour expliquer Manon : elle n'aime pas l'argent, elle craint d'en manquer.", page: 24 },
    { start: "la liberté étant le plus cher", end: "de tous les biens", theme: "Liberté", use: "Pour l'évasion de Saint-Lazare.", page: 38 },
    { start: "J'ai été légère et volage, et même en vous aimant éperdument,", end: "comme j'ai toujours fait, je n'étais qu'une ingrate.", theme: "Amour", use: "Pour le changement de Manon en Amérique.", page: 76 },
    { start: "Je la perdis; je reçus d'elle des marques d'amour", end: "au moment même qu'elle expirait.", theme: "Mort", use: "Pour une mort racontée avec retenue.", page: 81 },
    { start: "j'ensevelis pour toujours dans le sein de la terre", end: "ce qu'elle avait porté de plus parfait et de plus aimable.", theme: "Mort", use: "Pour l'adieu à Manon.", page: 81 },
  ],
  oral: [
    {
      question: "Des Grieux est-il une victime ou un coupable ?",
      hints: [
        { label: "Une victime.", text: "Il parle de destinée dès la première rencontre.", page: 7 },
        { label: "Un coupable.", text: "Il menace un prêtre qui l'a bien traité.", page: 38 },
        { label: "Un narrateur habile.", text: "Il demande qu'on le plaigne.", page: 6 },
      ],
    },
    {
      question: "Manon aime-t-elle vraiment Des Grieux ?",
      hints: [
        { label: "Les trahisons.", text: "Elle accepte l'argent de M. de B...", page: 18 },
        { label: "La peur de manquer.", text: "Elle ne peut pas vivre sans plaisirs.", page: 24 },
        { label: "L'aveu final.", text: "En Amérique, elle se reproche ses inconstances.", page: 76 },
      ],
    },
    {
      question: "Quel rôle joue l'argent dans le roman ?",
      hints: [
        { label: "Il sépare.", text: "Les hommes riches achètent ce que le chevalier ne peut offrir.", page: 18 },
        { label: "Il corrompt.", text: "Des Grieux se fait passer pour un frère naïf.", page: 30 },
        { label: "Il s'infiltre partout.", text: "Même parler à Manon se paie à l'heure.", page: 72 },
      ],
    },
    {
      question: "Pourquoi la fin se passe-t-elle en Amérique ?",
      hints: [
        { label: "Un nouveau départ.", text: "Des Grieux se sent apaisé en s'éloignant de l'Europe.", page: 75 },
        { label: "Les mêmes lois.", text: "Le Gouverneur dispose de Manon.", page: 78 },
        { label: "Le désert.", text: "Il n'y a plus rien autour d'eux que leur amour.", page: 81 },
      ],
    },
  ],
  sheet: {
    story:
      "Des Grieux, dix-sept ans, abandonne tout pour Manon. Elle l'aime, mais le quitte quand l'argent manque. Tricheries, prisons et évasions se suivent. Manon est exilée en Amérique ; il la suit. Après un duel, ils fuient et Manon meurt dans le désert.",
    people: [
      { name: "Des Grieux", text: "chevalier de bonne famille, narrateur de son histoire" },
      { name: "Manon Lescaut", text: "jeune femme charmante, qui craint la pauvreté" },
      { name: "Tiberge", text: "ami fidèle et pieux" },
      { name: "Lescaut", text: "frère de Manon, joueur et profiteur" },
      { name: "G... M... père et fils", text: "riches rivaux qui font arrêter les amants" },
      { name: "Synnelet", text: "neveu du Gouverneur, amoureux de Manon" },
    ],
    themes: [
      { name: "La passion", text: "plus forte que la raison" },
      { name: "L'argent", text: "il fait et défait les couples" },
      { name: "La morale", text: "un récit qui condamne et attendrit" },
      { name: "La société", text: "les nobles et les pauvres ne sont pas punis de la même façon" },
    ],
    quotes: [0, 2, 3, 5, 8],
    passages: [
      { name: "La rencontre à Amiens", page: 6 },
      { name: "Le parloir de Saint-Sulpice", page: 17 },
      { name: "L'évasion de Saint-Lazare", page: 38 },
      { name: "La mort de Manon", page: 81 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "Le roman paraît en 1731, comme dernier volume des « Mémoires et aventures d'un homme de qualité ». Son titre complet est « Histoire du chevalier des Grieux et de Manon Lescaut ». Il fait scandale : en 1733, des exemplaires sont saisis à Paris.",
          "L'action se passe surtout vers la fin du règne de Louis XIV et la Régence. L'argent circule, on joue beaucoup, et des femmes sont réellement envoyées de force en Louisiane.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Un premier narrateur, l'homme de qualité, rencontre Des Grieux et lui laisse la parole. Nous ne connaissons donc Manon que par celui qui l'aime.",
          "L'histoire avance par répétition : bonheur, manque d'argent, trahison ou tromperie, prison. À chaque tour, la chute est plus profonde.",
        ],
      },
      {
        title: "Écriture",
        paragraphs: [
          "Le style est simple et rapide, avec beaucoup d'exclamations et de larmes. Des Grieux commente ses fautes au moment où il les raconte : il sait déjà comment tout finira.",
          "Manon n'est presque pas décrite. On sait qu'elle a du charme, rarement en quoi : chaque lecteur l'imagine.",
        ],
      },
      {
        title: "Pour aller plus loin",
        paragraphs: [
          "L'auteur promet une leçon de morale dans son avis. Mais le récit rend les amants touchants. C'est cette hésitation qui fait encore discuter le roman.",
          "L'histoire a inspiré des opéras, dont « Manon » de Massenet et « Manon Lescaut » de Puccini. On peut aussi la comparer avec « L'Étranger » de Camus, au même programme : deux narrateurs qui racontent leur propre chute, l'un avec passion, l'autre avec froideur.",
        ],
      },
    ],
    passages: [
      { title: "Le regret avant la faute", quote: "Hélas! que ne le marquais-je un jour plus tôt!", comment: "Un seul jour a tout changé. Le narrateur fait sentir le poids du hasard.", page: 6 },
      { title: "Coup de foudre", quote: "je me trouvai enflammé tout d'un coup", comment: "Le mot « enflammé » dit une force qui s'impose. Le garçon sage devient un autre en un instant.", page: 6 },
      { title: "La lumière d'un visage", quote: "C'était un air si fin, si doux, si engageant, l'air de l'Amour même.", comment: "Le portrait ne donne aucun détail précis : il dit un effet, pas un visage.", page: 17 },
      { title: "Une lutte vite perdue", quote: "Mais ce combat fut léger et dura peu.", comment: "La phrase courte montre la faiblesse de la volonté devant la passion.", page: 24 },
      { title: "La douleur sans nom", quote: "Ce fut une de ces situations uniques auxquelles on n'a rien éprouvé qui soit semblable.", comment: "Après la lettre de Manon, le narrateur analyse finement un sentiment qu'il n'arrive pas à nommer.", page: 27 },
      { title: "Survivre", quote: "Mon âme ne suivit pas la sienne.", comment: "Une phrase très courte, et la punition est dite : il doit continuer à vivre.", page: 81 },
    ],
    questions: [
      { question: "Manon Lescaut est-il un roman moral ?", plan: ["Un avis qui promet une leçon.", "Des héros que l'on plaint malgré leurs fautes.", "Une morale laissée au jugement du lecteur."] },
      { question: "Peut-on faire confiance au récit de Des Grieux ?", plan: ["Un narrateur sincère, qui avoue ses fautes.", "Un narrateur qui s'excuse sans cesse.", "Le silence de Manon, qu'on n'entend que par lui."] },
      { question: "La passion rend-elle libre ou prisonnier ?", plan: ["Elle brise les règles de la famille et de l'Église.", "Elle mène aux dettes et aux prisons.", "Une liberté payée par la perte de tout."] },
    ],
  },
  checked: "2027-01-01",
};
