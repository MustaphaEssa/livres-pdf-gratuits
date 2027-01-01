// Baudelaire, « Les Fleurs du mal » : PDF du site (édition Gutenberg), choix de poèmes. Il y manque « Correspondances », « Parfum exotique » et « Les Aveugles ».
import type { StudyPath } from "./study-paths";

export const LES_FLEURS_DU_MAL: StudyPath = {
  bookSlug: "les-fleurs-du-mal-1857-1861-baudelaire",
  title: "Les Fleurs du mal",
  author: "Charles Baudelaire",
  year: 1857,
  exam: "Suisse, maturité professionnelle fédérale",
  theme: "Sept poèmes du programme",
  source: {
    label: "liste officielle des ouvrages littéraires de l'EFMP (SEFRI)",
    url: "https://www.sbfi.admin.ch/dam/fr/sd-web/ELIzrG7GrlSM/EBMP_Liste%20literarischer%20Werke_f.pdf",
  },
  metaTitle: "Les Fleurs du mal de Baudelaire : 7 poèmes, quiz et analyse",
  metaDescription:
    "L'Albatros, Élévation, La Chevelure, Le Chat, Spleen, L'Horloge, À une passante : résumé, quiz de 20 questions avec la page, citations et analyse.",
  lead: "Sept poèmes des « Fleurs du mal » expliqués simplement. La liste suisse en compte dix : « Correspondances », « Parfum exotique » et « Les Aveugles » ne sont pas dans l'édition de notre site, lisez-les dans la vôtre.",
  unit: { one: "Poème", many: "Poèmes" },
  unitNames: ["L'Albatros", "Élévation", "La Chevelure", "Le Chat", "Spleen", "L'Horloge", "À une passante"],
  chapterPages: [6, 7, 11, 20, 26, 33, 38],
  chapterEnds: [7, 7, 12, 20, 27, 34, 38],
  lastPage: 38,
  parts: [
    {
      title: "Le poète au-dessus des hommes",
      from: 1,
      to: 2,
      summary:
        "Dans « L'Albatros », des marins capturent un grand oiseau : magnifique en vol, il devient ridicule sur le pont. Le poète lui ressemble. Dans « Élévation », l'esprit s'envole loin des ennuis de la terre et comprend le langage secret des choses.",
      points: [
        "Le ciel est la vraie place du poète, le sol est un exil.",
        "« L'Albatros » raconte une petite scène, puis en donne le sens dans la dernière strophe.",
        "« Élévation » montre le mouvement inverse : au lieu de tomber, on monte.",
      ],
    },
    {
      title: "Les parfums et les sens",
      from: 3,
      to: 4,
      summary:
        "Dans « La Chevelure », le parfum des cheveux d'une femme fait naître un voyage vers des pays chauds. Dans « Le Chat », un chat se promène dans l'esprit du poète : sa voix apaise, sa fourrure sent bon, ses yeux semblent regarder au fond de lui.",
      points: [
        "Un parfum suffit pour rêver et se souvenir.",
        "Les sens se mélangent : on peut boire une odeur, un son, une couleur.",
        "Le chat est à la fois un animal réel et un être mystérieux.",
      ],
    },
    {
      title: "L'ennui et le temps",
      from: 5,
      to: 6,
      summary:
        "Plusieurs poèmes portent le titre « Spleen ». Celui du programme commence par « Quand le ciel bas et lourd » : le monde devient une prison et l'angoisse gagne. Dans « L'Horloge », le temps parle et menace : chaque minute perdue est volée à la vie.",
      points: [
        "Le « spleen » est un ennui très profond, proche du désespoir.",
        "La pluie, le cachot, les araignées donnent un corps à cette douleur.",
        "L'horloge répète « Souviens-toi », comme un tic-tac.",
      ],
    },
    {
      title: "La rencontre dans la ville",
      from: 7,
      to: 7,
      summary:
        "Dans une rue bruyante, le poète croise une femme en deuil, belle et fière. Leurs regards se touchent un instant, puis elle disparaît. Il ne la reverra sans doute jamais, mais il est sûr qu'ils auraient pu s'aimer.",
      points: [
        "Le poème appartient aux « Tableaux parisiens », consacrés à la grande ville.",
        "Tout se joue en une seconde : un éclair, puis la nuit.",
        "L'amour est parfait parce qu'il n'a pas lieu.",
      ],
    },
  ],
  quiz: [
    { question: "Pourquoi les marins prennent-ils des albatros ?", options: ["Pour s'amuser", "Pour les manger", "Pour les vendre"], answer: 0, proof: "Souvent, *pour s'amuser*, les hommes d'équipage", page: 6 },
    { question: "Comment sont les oiseaux une fois sur le pont ?", options: ["Agressifs", "Maladroits et honteux", "Endormis"], answer: 1, proof: "Que ces rois de l'azur, *maladroits et honteux*", page: 6 },
    { question: "À quoi le poète est-il semblable ?", options: ["À l'archer", "Au marin", "Au prince des nuées"], answer: 2, proof: "Le Poète est semblable *au prince des nuées*", page: 7 },
    { question: "Qu'est-ce qui empêche l'oiseau de marcher ?", options: ["Ses ailes de géant", "Une blessure", "Une corde"], answer: 0, proof: "*Ses ailes de géant* l'empêchent de marcher.", page: 7 },
    { question: "À qui l'esprit est-il comparé dans « Élévation » ?", options: ["À un oiseau blessé", "À un bon nageur", "À un soldat"], answer: 1, proof: "Et, *comme un bon nageur* qui se pâme dans l'onde", page: 7 },
    { question: "Que doit fuir l'esprit dans « Élévation » ?", options: ["Le soleil", "Les fleurs", "Les miasmes morbides"], answer: 2, proof: "Envole-toi bien loin de ces *miasmes morbides*", page: 7 },
    { question: "Que comprend celui qui plane sur la vie ?", options: ["Le langage des fleurs et des choses muettes", "Le chant des marins", "Les lois de la science"], answer: 0, proof: "*Le langage des fleurs et des choses muettes!*", page: 7 },
    { question: "Dans « La Chevelure », que dort-il dans les cheveux ?", options: ["Un chat", "Des souvenirs", "Un oiseau"], answer: 1, proof: "*Des souvenirs dormant* dans cette chevelure", page: 11 },
    { question: "Quelles régions du monde la chevelure évoque-t-elle ?", options: ["La Grèce et Rome", "Le Nord", "L'Asie et l'Afrique"], answer: 2, proof: "*La langoureuse Asie et la brûlante Afrique*", page: 11 },
    { question: "Quelles senteurs le poète respire-t-il ?", options: ["L'huile de coco, le musc et le goudron", "La rose et le lilas", "Le pain et le vin"], answer: 0, proof: "*De l'huile de coco, du musc et du goudron.*", page: 12 },
    { question: "Où se promène le chat ?", options: ["Sur les toits", "Dans la cervelle du poète", "Dans la rue"], answer: 1, proof: "*Dans ma cervelle se promène*", page: 20 },
    { question: "De quoi la voix du chat n'a-t-elle pas besoin ?", options: ["De musique", "De silence", "De mots"], answer: 2, proof: "Elle n'a pas *besoin de mots*.", page: 20 },
    { question: "À quoi ressemblent les prunelles du chat ?", options: ["À des fanaux et des opales", "À des étoiles mortes", "À des braises"], answer: 0, proof: "*Clairs fanaux, vivantes opales*", page: 20 },
    { question: "Dans « Spleen », à quoi le ciel ressemble-t-il ?", options: ["À un miroir", "À un couvercle", "À une mer"], answer: 1, proof: "Quand le ciel bas et lourd pèse *comme un couvercle*", page: 26 },
    { question: "À quel animal l'Espérance est-elle comparée ?", options: ["À une araignée", "À un corbeau", "À une chauve-souris"], answer: 2, proof: "Où l'Espérance, *comme une chauve-souris*", page: 26 },
    { question: "Que font les araignées ?", options: ["Elles tendent leurs filets dans les cerveaux", "Elles fuient la pluie", "Elles meurent"], answer: 0, proof: "Vient tendre ses filets *au fond de nos cerveaux*", page: 26 },
    { question: "Comment l'horloge est-elle nommée au début du poème ?", options: ["Vieille amie", "Dieu sinistre", "Machine fidèle"], answer: 1, proof: "Horloge *dieu sinistre*, effrayant, impassible", page: 33 },
    { question: "Selon l'horloge, à quoi le Temps ressemble-t-il ?", options: ["À un voleur", "À un juge", "À un joueur avide"], answer: 2, proof: "le Temps est *un joueur avide*", page: 34 },
    { question: "Comment la passante est-elle habillée ?", options: ["En grand deuil", "En blanc", "En robe de bal"], answer: 0, proof: "Longue, mince, *en grand deuil*, douleur majestueuse", page: 38 },
    { question: "Que fait le regard de la passante au poète ?", options: ["Il l'effraie", "Il le fait renaître", "Il le fait rire"], answer: 1, proof: "Dont le regard *m'a fait soudainement renaître*", page: 38 },
  ],
  quotes: [
    { start: "Exilé sur le sol au milieu des huées,", end: "Ses ailes de géant l'empêchent de marcher.", theme: "Le poète", use: "Pour l'image du poète grand et incompris.", page: 7 },
    { start: "--Qui plane sur la vie et comprend sans effort", end: "Le langage des fleurs et des choses muettes!", theme: "Le poète", use: "Pour montrer le poète qui lit le monde.", page: 7 },
    { start: "Tout un monde lointain, absent, presque défunt,", end: "Vit dans tes profondeurs, forêt aromatique!", theme: "Voyage", use: "Pour le pouvoir d'un parfum : faire revenir un pays.", page: 11 },
    { start: "Un port retentissant où mon âme peut boire", end: "A grands flots le parfum, le son et la couleur;", theme: "Les sens", use: "Pour expliquer les synesthésies : plusieurs sens à la fois.", page: 11 },
    { start: "N'es-tu pas l'oasis où je rêve, et la gourde", end: "Où je hume à longs traits le vin du souvenir?", theme: "Souvenir", use: "Pour la fin de « La Chevelure ».", page: 12 },
    { start: "Elle endort les plus cruels maux", end: "Et contient toutes les extases;", theme: "Les sens", use: "Pour la voix du chat, comparée à une musique.", page: 20 },
    { start: "Quand le ciel bas et lourd pèse comme un couvercle", end: "Sur l'esprit gémissant en proie aux longs ennuis,", theme: "Spleen", use: "Pour définir le spleen par une image.", page: 26 },
    { start: "l'Espoir, Vaincu, pleure,", end: "et l'Angoisse atroce, despotique, Sur mon crâne incliné plante son drapeau noir.", theme: "Spleen", use: "Pour la défaite finale de l'espoir.", page: 27 },
    { start: "Les minutes, mortel folâtre, sont des gangues", end: "Qu'il ne faut pas lâcher sans en extraire l'or!", theme: "Le temps", use: "Pour l'idée que chaque minute compte.", page: 34 },
    { start: "O toi que j'eusse aimée,", end: "ô toi qui le savais!", theme: "Amour", use: "Pour le dernier vers de « À une passante ».", page: 38 },
  ],
  oral: [
    {
      question: "Quelle idée Baudelaire se fait-il du poète ?",
      hints: [
        { label: "Un être supérieur.", text: "Il est le prince des nuées.", page: 7 },
        { label: "Un être moqué.", text: "Au sol, l'oiseau fait rire les marins.", page: 7 },
        { label: "Un traducteur.", text: "Il comprend les choses muettes.", page: 7 },
      ],
    },
    {
      question: "Comment les sens font-ils voyager ?",
      hints: [
        { label: "L'odorat.", text: "Les cheveux sentent le coco, le musc, le goudron.", page: 12 },
        { label: "L'ouïe.", text: "La voix du chat agit comme un vers et un philtre.", page: 20 },
        { label: "Le mélange.", text: "L'âme boit le parfum, le son et la couleur.", page: 11 },
      ],
    },
    {
      question: "Comment Baudelaire rend-il l'angoisse visible ?",
      hints: [
        { label: "L'enfermement.", text: "Le ciel est un couvercle, la terre un cachot.", page: 26 },
        { label: "Les animaux.", text: "Une chauve-souris, des araignées.", page: 26 },
        { label: "La fin.", text: "Le drapeau noir de l'Angoisse.", page: 27 },
      ],
    },
    {
      question: "En quoi « À une passante » est-il un poème moderne ?",
      hints: [
        { label: "Le lieu.", text: "Une rue bruyante au lieu d'un paysage.", page: 38 },
        { label: "La durée.", text: "Un éclair, puis la nuit.", page: 38 },
        { label: "Le hasard.", text: "Deux inconnus se croisent sans se parler.", page: 38 },
      ],
    },
  ],
  sheet: {
    story:
      "Baudelaire oppose deux forces : l'idéal, qui élève, et le spleen, qui écrase. Le poète vole dans « Élévation », tombe dans « L'Albatros ». Les parfums ouvrent un ailleurs ; l'ennui et l'horloge ferment tout. Dans la rue, une inconnue fait briller un instant ce qui aurait pu être.",
    people: [
      { name: "Le poète", text: "un « je » partagé entre le rêve et l'angoisse" },
      { name: "L'albatros", text: "image du poète, beau en vol, ridicule à terre" },
      { name: "La femme à la chevelure", text: "celle dont le parfum fait voyager" },
      { name: "Le chat", text: "animal réel et esprit familier" },
      { name: "L'horloge", text: "le temps, qui parle et menace" },
      { name: "La passante", text: "une inconnue en deuil, croisée une seule fois" },
    ],
    themes: [
      { name: "L'idéal", text: "s'élever, rêver, partir" },
      { name: "Le spleen", text: "l'ennui qui enferme" },
      { name: "Les sens", text: "parfums, sons et couleurs se répondent" },
      { name: "Le temps", text: "un ennemi qui gagne toujours" },
    ],
    quotes: [0, 3, 6, 8, 9],
    passages: [
      { name: "La dernière strophe de L'Albatros", page: 7 },
      { name: "Le port dans La Chevelure", page: 11 },
      { name: "Spleen, « Quand le ciel bas et lourd »", page: 26 },
      { name: "À une passante", page: 38 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "Le recueil paraît en 1857. La même année, la justice condamne Baudelaire et six poèmes doivent être retirés. Une nouvelle édition sort en 1861 avec d'autres textes, dont « L'Albatros », « La Chevelure », « L'Horloge » et « À une passante ».",
          "Baudelaire écrit après les romantiques. Il garde leur goût du rêve, mais il regarde aussi la ville, la laideur et l'ennui.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Le recueil est organisé en parties. Les six premiers poèmes étudiés ici viennent de « Spleen et Idéal », le septième des « Tableaux parisiens ».",
          "Les formes varient : des quatrains pour « L'Albatros » et « Spleen », des strophes de cinq vers pour « La Chevelure », un sonnet pour « À une passante ».",
        ],
      },
      {
        title: "Écriture",
        paragraphs: [
          "Baudelaire part souvent d'une chose concrète : un oiseau, des cheveux, une horloge. Une comparaison ou une allégorie lui donne ensuite un second sens. L'Espérance, l'Angoisse, le Temps deviennent des personnages, avec une majuscule.",
          "Les sons comptent autant que les images. Dans « Spleen », trois strophes commencent par « Quand » : la phrase s'étire, et le lecteur attend, comme enfermé lui aussi.",
        ],
      },
      {
        title: "Pour aller plus loin",
        paragraphs: [
          "Le titre du recueil résume son projet : tirer de la beauté (les fleurs) de ce qui fait souffrir ou fait honte (le mal).",
          "Lisez aussi « Correspondances » dans votre édition : ce sonnet explique l'idée des sens qui se répondent, que l'on trouve à l'œuvre dans « La Chevelure ».",
        ],
      },
    ],
    passages: [
      { title: "Des ailes devenues inutiles", quote: "Comme des avirons traîner à côté d'eux.", comment: "Les ailes, faites pour le ciel, sont comparées à des rames : sur le bateau, elles ne servent plus à rien.", page: 6 },
      { title: "L'envol", quote: "Au-dessus des étangs, au-dessus des vallées", comment: "La répétition fait monter le regard par étapes, des étangs jusqu'au-delà des étoiles.", page: 7 },
      { title: "La mer dans les cheveux", quote: "Fortes tresses, soyez la houle qui m'enlève!", comment: "La métaphore change les cheveux en vagues : le voyage peut commencer sans quitter la chambre.", page: 11 },
      { title: "Un regard qui inquiète", quote: "Qui me contemplent fixement.", comment: "Le poète croyait regarder le chat ; à la fin, c'est le chat qui le regarde de l'intérieur.", page: 20 },
      { title: "Le temps gagne toujours", quote: "Qui gagne sans tricher, à tout coup! c'est la loi.", comment: "Le vers est coupé en trois morceaux secs, comme une sentence.", page: 34 },
      { title: "La seconde de la rencontre", quote: "Un éclair... puis la nuit!", comment: "Les points de suspension séparent la lumière et la nuit : la rencontre est finie avant même d'être dite.", page: 38 },
    ],
    questions: [
      { question: "Le poète des « Fleurs du mal » est-il heureux d'être différent ?", plan: ["Sa différence l'élève au-dessus des autres.", "Elle l'isole et l'expose aux moqueries.", "Il en fait sa matière : ses poèmes naissent de cet écart."] },
      { question: "Le rêve permet-il d'échapper au spleen ?", plan: ["Les parfums et l'envol ouvrent un ailleurs.", "Le ciel se referme, le temps rattrape tout.", "Il reste le poème, qui garde la trace du rêve."] },
      { question: "Comment Baudelaire rend-il beau ce qui fait peur ?", plan: ["Des sujets sombres : prison, mort, temps.", "Des images fortes et des vers réguliers.", "Une beauté qui n'efface pas la douleur, mais la fait voir."] },
    ],
  },
  checked: "2027-01-01",
};
