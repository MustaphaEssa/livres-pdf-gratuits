// Analyses des parcours français. Les passages reprennent des citations du parcours (par leur rang),
// déjà contrôlées dans le PDF : pas de texte recopié à la main.
import type { StudyAnalysis, StudyPath } from "./study-paths";

type Analysis = Omit<StudyAnalysis, "passages"> & { passages: { quote: number; title: string; comment: string }[] };

const ANALYSES: Record<string, Analysis> = {
  "cahier-de-douai": {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "À l'automne 1870, Rimbaud, qui a seize ans, recopie à Douai vingt-deux poèmes pour Paul Demeny. La France est en guerre contre la Prusse depuis l'été et le Second Empire s'effondre en septembre.",
          "Cette année-là, l'adolescent fugue plusieurs fois de Charleville. La route, l'auberge et la guerre vues dans les poèmes viennent de ce moment de rupture.",
        ],
      },
      {
        title: "Composition du recueil",
        paragraphs: [
          "Le « Cahier de Douai » n'est pas un livre publié par son auteur : c'est un ensemble de manuscrits réunis après coup sous ce nom. On évitera de prêter à Rimbaud un plan définitif.",
          "On peut y suivre des fils : l'amour et le désir, la satire politique et sociale, la guerre, puis la bohème heureuse de plusieurs sonnets.",
        ],
      },
      {
        title: "Écriture",
        paragraphs: [
          "Rimbaud hérite de formes connues, sonnet et alexandrin, et les bouscule : enjambements, rejets, mots familiers ou crus au milieu du vers noble.",
          "Les couleurs et les sensations portent le sens : dans « Le Dormeur du val », la lumière et la verdure préparent le contraste avec les « deux trous rouges ».",
        ],
      },
      {
        title: "Pour aller plus loin (université)",
        paragraphs: [
          "L'émancipation est-elle d'abord thématique (fuir, se révolter) ou poétique (défaire les modèles) ? Les poèmes permettent de montrer que les deux avancent ensemble.",
          "Le jeune poète imite et parodie ses aînés, Victor Hugo ou les Parnassiens : la reprise est chez lui une manière de s'en détacher.",
        ],
      },
    ],
    passages: [
      { quote: 0, title: "L'ouverture de « Roman »", comment: "Une maxime à l'allure sérieuse pour dire la légèreté. Le poète de seize ans joue à parler comme un adulte qui se souvient." },
      { quote: 2, title: "La première image de « Ma Bohème »", comment: "La pauvreté devient signe de liberté. Le rythme suit la marche, et le « je » se met en scène avec humour." },
      { quote: 5, title: "Le cri à la Nature dans « Le Mal »", comment: "L'apostrophe oppose la Nature qui crée à la guerre qui détruit. L'adverbe « saintement » donne à la nature le sacré que le poème refuse ailleurs au culte." },
      { quote: 4, title: "La chute du « Dormeur du val »", comment: "La phrase courte, « Tranquille », prolonge l'illusion du sommeil ; la suite la détruit. La guerre n'est jamais nommée." },
      { quote: 7, title: "Les enfants des « Effarés »", comment: "Aucun discours sur l'injustice : une posture, à genoux, et un regard. L'exclamation fait entendre la compassion." },
    ],
    questions: [
      { question: "Le Cahier de Douai est-il seulement le recueil d'un adolescent révolté ?", plan: ["Oui par les cibles : l'Empereur, les bourgeois, l'hypocrisie, la guerre.", "Mais aussi un recueil de joie, d'amour rêvé et de sensations.", "La révolte la plus durable est dans la langue et le vers."] },
      { question: "Comment la poésie devient-elle chez Rimbaud un moyen de s'émanciper ?", plan: ["Partir : la route, la bohème, la nature.", "Contester : satire du pouvoir et des conventions.", "Inventer : désarticuler les formes héritées."] },
      { question: "Quelle place tient le regard sur le réel dans ces poèmes ?", plan: ["Un réel concret : auberge, boulangerie, champ de bataille.", "Un réel déformé par la caricature.", "Un réel transfiguré par l'imagination."] },
    ],
  },
  "le-menteur": {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "Corneille fait jouer « Le Menteur » vers 1643-1644, après ses grandes tragédies des années précédentes comme « Horace » et « Cinna ». Il revient à la comédie.",
          "La pièce adapte une comédie espagnole, « La Vérité suspecte » de Juan Ruiz de Alarcón. Corneille transporte l'action dans le Paris élégant de son temps : les Tuileries et la place Royale.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Cinq actes en alexandrins. L'intrigue repose sur une erreur de départ : Dorante confond les noms de Clarice et de Lucrèce.",
          "Chaque mensonge sauve une situation et en crée une plus difficile. Le dénouement ne corrige pas le menteur : il le marie.",
        ],
      },
      {
        title: "Personnages et comique",
        paragraphs: [
          "Dorante est un improvisateur : ses récits de guerre, de fête et de mariage sont des morceaux de bravoure qui charment autant qu'ils trompent.",
          "Cliton, le valet, voit la vérité et s'en étonne : il est le relais du spectateur. Géronte incarne l'honneur et fait un instant basculer la comédie vers la gravité.",
        ],
      },
      {
        title: "Pour aller plus loin (université)",
        paragraphs: [
          "Le menteur est proche du dramaturge : il invente des décors, des dialogues et des personnages. La pièce réfléchit sur les pouvoirs de la fiction et du théâtre.",
          "L'héritage baroque de l'illusion rencontre ici la morale aristocratique de la parole donnée.",
        ],
      },
    ],
    passages: [
      { quote: 0, title: "L'entrée de Dorante", comment: "Changer d'habit, c'est changer de rôle. Dès le premier vers, l'identité est une affaire de costume." },
      { quote: 2, title: "L'éloge du mensonge", comment: "L'exclamation célèbre un « secret » : Dorante parle de son vice comme d'un savoir-faire." },
      { quote: 4, title: "La mise en garde", comment: "Une maxime au présent, facile à retenir : elle annonce le mécanisme comique de l'acte IV." },
      { quote: 7, title: "La colère de Géronte", comment: "La noblesse se juge aux actes. Le vers donne à la comédie un accent de tragédie familiale." },
      { quote: 9, title: "La pointe finale", comment: "L'adresse au public renverse la morale attendue. L'ironie laisse le spectateur juger." },
    ],
    questions: [
      { question: "Le Menteur est-il une pièce morale ?", plan: ["Le mensonge est dénoncé par Cliton et par Géronte.", "Mais il séduit, divertit et n'est pas puni.", "La pièce donne à penser plutôt qu'à obéir."] },
      { question: "En quoi Dorante est-il un créateur ?", plan: ["Des récits pleins de détails.", "Une improvisation sous la contrainte.", "Un double du poète de théâtre."] },
      { question: "Comment le mensonge fait-il avancer l'intrigue ?", plan: ["Il noue la confusion des deux jeunes femmes.", "Il provoque duel, jalousie et faux mariage.", "La vérité finale arrive sans effacer le plaisir du jeu."] },
    ],
  },
  "on-ne-badine-pas-avec-l-amour": {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "Musset publie la pièce en 1834, à l'époque de sa liaison tourmentée avec George Sand. Elle paraît pour être lue et n'est créée sur scène qu'en 1861, après sa mort.",
          "Après l'échec de « La Nuit vénitienne » en 1830, Musset écrit un théâtre libre des contraintes de la scène : lieux multiples, ton mêlé.",
        ],
      },
      {
        title: "Genre et structure",
        paragraphs: [
          "Le titre est celui d'un proverbe, genre mondain et léger. La pièce en trois actes le retourne : le jeu mène à la mort.",
          "C'est un drame romantique : le grotesque des précepteurs côtoie le sublime des grandes tirades, et le Chœur commente comme dans le théâtre antique.",
        ],
      },
      {
        title: "Personnages et langage",
        paragraphs: [
          "Camille et Perdican s'aiment et se combattent avec des mots. Les fantoches, Blazius, Bridaine et Dame Pluche, parlent beaucoup sans rien comprendre.",
          "Rosette prend les paroles au sérieux : elle est la seule à ne pas jouer, et la seule à en mourir.",
        ],
      },
      {
        title: "Pour aller plus loin (université)",
        paragraphs: [
          "La parole amoureuse est-elle jamais sincère ? Lettres surprises, déclarations écoutées en cachette : chacun parle pour un public.",
          "La religion, l'éducation et le rang social pèsent sur des personnages qui se croient libres.",
        ],
      },
    ],
    passages: [
      { quote: 4, title: "L'idéal de Camille", comment: "Trois fois « je veux » : une volonté qui prétend aimer sans risque. La contradiction prépare le drame." },
      { quote: 6, title: "La réponse de Perdican", comment: "La souffrance et l'erreur sont admises ; la conjonction « mais » fait de l'amour ce qui donne son prix à la vie." },
      { quote: 3, title: "Le bon sens de Rosette", comment: "La tautologie dit une méfiance envers les beaux discours. L'ironie tragique est qu'elle finira par les croire." },
      { quote: 8, title: "Le langage des femmes", comment: "Camille distingue la langue et l'être. La question défend une sincérité cachée derrière les mots trompeurs." },
      { quote: 9, title: "L'aveu à l'orgueil", comment: "L'allégorie fait de l'orgueil un conseiller : Perdican nomme enfin la cause du malheur, trop tard." },
    ],
    questions: [
      { question: "Comédie ou tragédie ?", plan: ["Une comédie de proverbe, avec ses fantoches.", "Une montée de la cruauté au fil des stratagèmes.", "La mort de Rosette transforme le jeu en drame."] },
      { question: "Que peut la parole dans la pièce ?", plan: ["Elle séduit et débat.", "Elle manipule et blesse.", "Elle avoue la vérité quand il est trop tard."] },
      { question: "Camille et Perdican sont-ils responsables de la mort de Rosette ?", plan: ["Leur orgueil fait de Rosette un instrument.", "Leur éducation les a armés contre l'aveu.", "La différence de rang rend Rosette plus exposée."] },
    ],
  },
  "pot-bouille": {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "Zola publie « Pot-Bouille » en 1882. C'est le dixième roman des « Rougon-Macquart », histoire d'une famille sous le Second Empire.",
          "Octave Mouret, qui arrive de province dans ce roman, devient le héros d'« Au Bonheur des Dames » l'année suivante.",
        ],
      },
      {
        title: "Structure et espace",
        paragraphs: [
          "Dix-huit chapitres et presque un seul lieu : un immeuble de la rue de Choiseul. Les étages et les escaliers organisent la société.",
          "Deux envers se répondent : le grand escalier, propre et silencieux, et la cour de service, où les bonnes disent tout.",
        ],
      },
      {
        title: "Écriture naturaliste et satire",
        paragraphs: [
          "Zola observe un milieu comme on mène une enquête : argent des dots, héritages, maladies, domestiques.",
          "La satire naît du contraste répété entre les discours de vertu et les conduites. L'ironie du narrateur et le comique de répétition tiennent lieu de jugement.",
        ],
      },
      {
        title: "Pour aller plus loin (université)",
        paragraphs: [
          "Le naturalisme prétend à l'observation ; ici la composition pousse vers la caricature. On peut discuter la part du document et celle de la charge.",
          "La « pot-bouille » désigne la cuisine ordinaire du ménage : le titre annonce une bourgeoisie vue depuis ses restes.",
        ],
      },
    ],
    passages: [
      { quote: 1, title: "Les portes d'acajou", comment: "« Abîmes d'honnêteté » : l'alliance du gouffre et de la vertu rend l'éloge suspect dès le début." },
      { quote: 3, title: "La pêche au mari", comment: "La métaphore fait du mariage une capture. Le verbe familier contredit les grands principes." },
      { quote: 5, title: "La cour de service", comment: "L'image de l'égout prend la maison à rebours : ce que les salons cachent s'écoule par les cuisines." },
      { quote: 7, title: "La leçon de Mme Josserand", comment: "Une équivalence sans détour entre argent et respect. La bourgeoise dit tout haut la règle du roman." },
      { quote: 9, title: "La dernière phrase", comment: "Le mot brutal d'une bonne conclut. Le jugement vient d'en bas et vise tous les étages." },
    ],
    questions: [
      { question: "Comment l'immeuble permet-il de dévoiler la société ?", plan: ["Une façade qui affiche la morale.", "Des intérieurs où règnent argent et adultère.", "Une cour de service qui fait circuler la vérité."] },
      { question: "Pot-Bouille est-il un roman comique ?", plan: ["Des scènes de vaudeville.", "Une satire féroce derrière le rire.", "Une fin où rien ne change, qui laisse un malaise."] },
      { question: "Quelle place les femmes occupent-elles dans ce monde ?", plan: ["Le mariage comme seule carrière.", "Des conduites façonnées par l'éducation et l'argent.", "Des sorts très inégaux entre maîtresses et servantes."] },
    ],
  },
  "therese-raquin": {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "Zola publie « Thérèse Raquin » en 1867. Une partie de la critique le traite de « littérature putride ».",
          "Dans la préface de la deuxième édition, en 1868, il se défend : il a voulu étudier des tempéraments et non des caractères.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Un drame resserré en trente-deux chapitres : l'enfermement, la passion, le meurtre, puis la lente destruction des meurtriers.",
          "Le crime coupe le roman : avant, les amants se désirent ; après, le noyé les sépare. La fin répond au meurtre par une double mort.",
        ],
      },
      {
        title: "Écriture et symboles",
        paragraphs: [
          "Le vocabulaire du corps, des nerfs et du sang sert une ambition scientifique, mais les images de tombe, de spectre et de noyé tirent le récit vers le fantastique.",
          "La morsure au cou, les portraits qui ressemblent à Camille et le regard de Mme Raquin paralysée rendent le crime toujours présent.",
        ],
      },
      {
        title: "Pour aller plus loin (université)",
        paragraphs: [
          "Si les personnages obéissent à leur tempérament, sont-ils responsables ? Le déterminisme affiché laisse pourtant place au calcul, donc au choix.",
          "Le roman naturaliste hérite ici du roman noir et du drame : on peut confronter le projet de la préface à l'effet produit sur le lecteur.",
        ],
      },
    ],
    passages: [
      { quote: 0, title: "L'arrivée dans la boutique", comment: "La comparaison avec la fosse fait du décor un tombeau avant tout crime." },
      { quote: 2, title: "La révolte de Thérèse", comment: "Elle accuse son éducation. La phrase explique la violence contenue sans l'excuser." },
      { quote: 6, title: "Des remords physiques", comment: "La thèse de la préface résumée en une phrase : l'adverbe « purement » écarte la conscience morale." },
      { quote: 7, title: "Les cinq portraits", comment: "La répétition du nom du mort fait de la peinture un aveu involontaire." },
      { quote: 9, title: "Le dernier regard", comment: "La victime muette devient juge. Le verbe « écrasant » donne au regard le poids d'un châtiment." },
    ],
    questions: [
      { question: "Thérèse Raquin est-il une étude scientifique ou un roman d'épouvante ?", plan: ["Le projet : tempéraments, nerfs, observation.", "Les effets : hallucinations, noyé, regard.", "La peur est la forme que prend l'analyse."] },
      { question: "Les meurtriers sont-ils punis ?", plan: ["La justice des hommes ne voit rien.", "Leur corps et leur couple les détruisent.", "Mme Raquin assiste à la fin comme un tribunal muet."] },
      { question: "Quel rôle joue le lieu ?", plan: ["Un enfermement qui nourrit la révolte.", "Un refuge secret de la passion.", "Une prison après le crime."] },
    ],
  },
};

/** Ajoute l'analyse au parcours, avec les passages tirés de ses citations. */
export function withAnalysis(slug: string, path: StudyPath): StudyPath {
  const a = ANALYSES[slug];
  if (!a) return path;
  return {
    ...path,
    analysis: {
      ...a,
      passages: a.passages.map(({ quote, title, comment }) => {
        const q = path.quotes[quote];
        return { title, comment, page: q.page, quote: `${q.start} ${q.end}` };
      }),
    },
  };
}
