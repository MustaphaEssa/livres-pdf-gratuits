// Victor Hugo, « Claude Gueux » (1834). Les pages sont celles du PDF du site (17 pages).
import type { StudyPath } from "./study-paths";

export const CLAUDE_GUEUX: StudyPath = {
  bookSlug: "claude-gueux",
  title: "Claude Gueux",
  author: "Victor Hugo",
  year: 1834,
  exam: "Collège et lycée",
  theme: "Le récit engagé",
  metaTitle: "Claude Gueux de Victor Hugo : résumé, quiz et analyse",
  metaDescription:
    "Claude Gueux en cinq moments : résumé, quiz de 20 questions avec la page, citations, analyse, sujets avec plan et fiche à imprimer.",
  lead: "Lisez le récit de Victor Hugo, vérifiez que vous avez suivi l'histoire de Claude et d'Albin, et comprenez comment un fait divers devient un plaidoyer. Chaque réponse renvoie à la bonne page.",
  unit: { one: "Moment", many: "Moments" },
  unitStarts: [
    "Il y a sept ou huit ans, un homme nommé Claude Gueux",
    "Un jour, Claude venait de dévorer sa maigre pitance",
    "Un soir enfin, le 25 octobre 1831",
    "Quand Claude reprit connaissance",
    "Nous avons cru devoir raconter en détail",
  ],
  chapterPages: [2, 4, 6, 11, 14],
  lastPage: 17,
  parts: [
    {
      title: "Claude à Clairvaux",
      from: 1,
      to: 1,
      summary:
        "Claude Gueux, un ouvrier pauvre qui ne sait pas lire, vole un hiver sans travail pour nourrir sa compagne et leur enfant. Il est condamné à cinq ans à la prison de Clairvaux. Il y prend un grand ascendant sur les autres détenus, ce que le directeur des ateliers, M. D., ne supporte pas.",
      points: [
        "Le vol vient de la misère : le récit commence par la cause.",
        "Claude est présenté comme intelligent et digne.",
        "Le directeur est obstiné et jaloux de son autorité.",
      ],
    },
    {
      title: "Albin, puis la séparation",
      from: 2,
      to: 2,
      summary:
        "Claude a toujours faim. Un jeune détenu, Albin, lui propose de partager sa ration chaque jour : une amitié profonde naît. Le directeur fait changer Albin de quartier. Claude demande pourquoi ; on lui répond seulement « Parce que ».",
      points: [
        "Albin donne à Claude le pain et l'affection.",
        "La séparation n'a aucune raison sérieuse.",
        "Claude prie, redemande, puis commence à menacer.",
      ],
    },
    {
      title: "Le jugement et le meurtre",
      from: 3,
      to: 3,
      summary:
        "Claude donne au directeur jusqu'au 4 novembre. Ce jour-là, il prend une hache, annonce son projet aux autres détenus, leur demande s'ils ont une objection, puis supplie une dernière fois M. D. Devant son refus, il le tue et essaie de se tuer avec les ciseaux de sa femme.",
      points: [
        "Claude se comporte comme un juge devant une assemblée.",
        "Il laisse au directeur une dernière chance.",
        "Aucun détenu ne le dénonce.",
      ],
    },
    {
      title: "Le procès et l'exécution",
      from: 4,
      to: 4,
      summary:
        "Guéri de ses blessures, Claude est jugé à Troyes en mars 1832. Il reconnaît tout et parle avec éloquence de la provocation morale qu'il a subie. Il est condamné à mort et exécuté le 8 juin 1832, après avoir donné sa dernière pièce pour les pauvres.",
      points: [
        "L'ouvrier illettré se révèle un orateur.",
        "Il pose la question que le tribunal évite : pourquoi ?",
        "Sa mort est racontée avec grandeur et simplicité.",
      ],
    },
    {
      title: "Le plaidoyer de Hugo",
      from: 5,
      to: 5,
      summary:
        "Le narrateur quitte le récit et s'adresse aux députés. Pour lui, la société a mal traité un homme bien doué. Il demande des écoles, une réforme des peines et des prisons, la suppression du bourreau, et conclut que la tête du peuple doit être cultivée plutôt que coupée.",
      points: [
        "Le cas de Claude devient une question pour toute la société.",
        "Deux problèmes : l'éducation et la pénalité.",
        "La religion est présentée comme une consolation pour les pauvres.",
      ],
    },
  ],
  quiz: [
    { question: "Pourquoi Claude a-t-il volé ?", options: ["Pour nourrir sa compagne et son enfant", "Pour payer ses dettes de jeu", "Pour s'enrichir"], answer: 0, proof: "trois jours de pain et de feu *pour la femme et pour l’enfant*", page: 2 },
    { question: "À combien d'années de prison est-il condamné ?", options: ["Deux ans", "Cinq ans", "Vingt ans"], answer: 1, proof: "et *cinq ans de prison* pour l’homme.", page: 2 },
    { question: "Où purge-t-il sa peine ?", options: ["Au bagne de Toulon", "À Bicêtre", "À la maison centrale de Clairvaux"], answer: 2, proof: "à *la maison centrale de Clairvaux*.", page: 2 },
    { question: "Que savait et ne savait pas faire Claude ?", options: ["Il ne savait pas lire, mais il savait penser", "Il savait lire, mais pas travailler", "Il ne savait ni parler ni compter"], answer: 0, proof: "*ne sachant pas lire et sachant penser*.", page: 2 },
    { question: "De quoi le directeur des ateliers est-il fier ?", options: ["D'être juste", "D'être tenace", "D'être aimé"], answer: 1, proof: "*Il était fier d’être tenace*, et se comparait à Napoléon.", page: 2 },
    { question: "De quoi Claude souffre-t-il surtout en prison ?", options: ["Du froid", "Du bruit", "De la faim"], answer: 2, proof: "Claude avait donc habituellement *faim* dans la prison de Clairvaux.", page: 4 },
    { question: "Que propose Albin à Claude ?", options: ["De partager sa ration", "De s'évader", "De lui apprendre à lire"], answer: 0, proof: "Que tu m’aides *à manger cela*. J’en ai trop.", page: 4 },
    { question: "Quel âge a Albin ?", options: ["Trente-six ans", "Vingt ans", "Cinquante ans"], answer: 1, proof: "Albin avait *vingt ans*", page: 4 },
    { question: "Pourquoi le directeur déteste-t-il Claude ?", options: ["Claude travaille mal", "Claude a essayé de fuir", "Il est jaloux de son autorité sur les détenus"], answer: 2, proof: "*Il était jaloux de ce voleur.*", page: 4 },
    { question: "Que répond le directeur quand Claude demande la raison de la séparation ?", options: ["Parce que", "C'est le règlement", "Albin est malade"], answer: 0, proof: "*Parce que*, dit le directeur.", page: 6 },
    { question: "Jusqu'à quelle date Claude laisse-t-il le temps au directeur ?", options: ["Au 25 décembre", "Au 4 novembre", "Au 8 juin"], answer: 1, proof: "Je vous donne *jusqu’au 4 novembre*.", page: 7 },
    { question: "Que Claude emporte-t-il pour tuer le directeur ?", options: ["Un couteau", "Les ciseaux", "Une hache"], answer: 2, proof: "C’est *une hache* pour tuer M. D. ce soir.", page: 8 },
    { question: "Que fait Claude avant d'agir ?", options: ["Il demande aux détenus s'ils ont une objection", "Il écrit au juge", "Il se cache dans la cour"], answer: 0, proof: "Avez-vous *quelque chose à dire* à cela ?", page: 8 },
    { question: "Avec quoi Claude essaie-t-il de se tuer ?", options: ["Avec la hache", "Avec les petits ciseaux de sa femme", "Avec un verre de montre"], answer: 1, proof: "les petits ciseaux de *« sa femme »*", page: 11 },
    { question: "Que répond Claude quand on lui demande pourquoi il a tué ?", options: ["Pour me venger", "Je ne sais pas", "Parce que"], answer: 2, proof: "On lui demanda pourquoi. Il répondit : *Parce que*.", page: 11 },
    { question: "Devant quelle cour comparaît-il ?", options: ["La cour d'assises de Troyes", "Le tribunal de Paris", "La cour de Dijon"], answer: 0, proof: "devant la cour d’assises *de Troyes*.", page: 12 },
    { question: "Comment Claude se définit-il devant les jurés ?", options: ["Un innocent", "Un voleur et un assassin", "Un fou"], answer: 1, proof: "Je suis *un voleur et un assassin*.", page: 13 },
    { question: "À qui Claude fait-il porter les ciseaux ?", options: ["À la sœur", "Au prêtre", "À Albin"], answer: 2, proof: "de faire porter de sa part *ces ciseaux à Albin*.", page: 14 },
    { question: "Quels sont les derniers mots de Claude ?", options: ["Pour les pauvres", "Vive la liberté", "Adieu, Albin"], answer: 0, proof: "*Pour les pauvres.*", page: 14 },
    { question: "Que Hugo demande-t-il de supprimer ?", options: ["Les écoles des bagnes", "Le bourreau", "Les jurés"], answer: 1, proof: "*supprimez le bourreau*.", page: 16 },
  ],
  quotes: [
    { start: "L’ouvrier était capable, habile, intelligent,", end: "fort maltraité par l’éducation, fort bien traité par la nature", theme: "Éducation", use: "Pour montrer que Claude n'est pas mauvais par nature.", page: 2 },
    { start: "Clairvaux, abbaye dont on a fait une bastille,", end: "cellule dont on a fait un cabanon, autel dont on a fait un pilori.", theme: "Prison", use: "Pour la critique du lieu dès la première page.", page: 2 },
    { start: "Il y a des hommes qui sont fer", end: "et des hommes qui sont aimant. Claude était aimant.", theme: "Autorité", use: "Pour l'ascendant naturel de Claude sur les détenus.", page: 3 },
    { start: "Une étroite amitié se noua", end: "entre ces deux hommes. Amitié de père à fils plutôt que de frère à frère.", theme: "Amitié", use: "Pour le lien entre Claude et Albin.", page: 4 },
    { start: "Pauvre lion en cage", end: "à qui l’on ôtait son chien !", theme: "Séparation", use: "Pour l'image de la souffrance de Claude.", page: 6 },
    { start: "Voilà un scélérat qui partage son pain", end: "avec ceux qui ont faim.", theme: "Amitié", use: "Pour renverser le jugement porté sur les détenus.", page: 12 },
    { start: "Je suis un voleur et un assassin.", end: "J’ai volé et tué. Mais pourquoi ai-je volé ? pourquoi ai-je tué ?", theme: "Justice", use: "Pour la question centrale du récit.", page: 13 },
    { start: "Qui est réellement coupable ?", end: "Est-ce lui ? Est-ce nous ?", theme: "Société", use: "Pour ouvrir une dissertation sur la responsabilité.", page: 15 },
    { start: "Le peuple a faim,", end: "le peuple a froid.", theme: "Misère", use: "Pour le ton du discours aux députés.", page: 16 },
    { start: "cultivez-la, défrichez-la,", end: "arrosez-la, fécondez-la, éclairez-la, moralisez-la, utilisez-la ; vous n’aurez pas besoin de la couper.", theme: "Éducation", use: "Pour la conclusion : instruire plutôt que punir.", page: 17 },
  ],
  oral: [
    {
      question: "Claude Gueux est-il coupable ?",
      hints: [
        { label: "Les faits.", text: "Il a volé, puis il a tué, et il le reconnaît.", page: 13 },
        { label: "La provocation.", text: "Quatre ans d'humiliations et la perte de son ami.", page: 13 },
        { label: "La société.", text: "Hugo demande qui est réellement coupable.", page: 15 },
      ],
    },
    {
      question: "Quel portrait Hugo fait-il du directeur ?",
      hints: [
        { label: "Sa fonction.", text: "Il tient à la fois du gardien et du marchand.", page: 2 },
        { label: "Son défaut.", text: "L'entêtement sans l'intelligence.", page: 2 },
        { label: "Sa jalousie.", text: "Il ne supporte pas l'autorité de Claude.", page: 4 },
      ],
    },
    {
      question: "Comment Hugo rend-il Claude admirable ?",
      hints: [
        { label: "Le physique.", text: "Une belle tête, digne et grave.", page: 2 },
        { label: "La parole.", text: "Au procès, il parle comme un orateur.", page: 12 },
        { label: "La mort.", text: "Il pardonne et pense aux pauvres.", page: 14 },
      ],
    },
    {
      question: "Pourquoi Hugo ne s'arrête-t-il pas à la mort de Claude ?",
      hints: [
        { label: "L'exemple.", text: "L'histoire pose le grand problème du peuple.", page: 14 },
        { label: "Le reproche.", text: "Les Chambres s'occupent de sujets moins graves.", page: 15 },
        { label: "La solution.", text: "Des écoles, des ateliers, d'autres peines.", page: 16 },
      ],
    },
  ],
  sheet: {
    story:
      "Claude Gueux, ouvrier pauvre, est emprisonné à Clairvaux pour un vol commis par nécessité. Le directeur des ateliers le sépare d'Albin, l'ami qui partageait son pain avec lui. Après avoir prié et averti, Claude tue le directeur. Il est guillotiné, et Hugo en tire un plaidoyer pour l'instruction du peuple.",
    people: [
      { name: "Claude Gueux", text: "ouvrier illettré, digne et intelligent" },
      { name: "Albin", text: "jeune détenu, son ami" },
      { name: "M. D.", text: "directeur des ateliers, obstiné et jaloux" },
      { name: "Les détenus", text: "témoins silencieux et fidèles" },
      { name: "Le narrateur", text: "Hugo, qui juge et interpelle" },
    ],
    themes: [
      { name: "La justice", text: "crime, provocation, peine de mort" },
      { name: "La misère", text: "faim, froid, vol" },
      { name: "L'éducation", text: "savoir lire pour ne pas tomber" },
      { name: "L'amitié", text: "le pain partagé" },
    ],
    quotes: [0, 3, 6, 7, 9],
    passages: [
      { name: "Le portrait de Claude", page: 2 },
      { name: "Le refus du directeur", page: 10 },
      { name: "Le discours final", page: 16 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "Hugo publie « Claude Gueux » en 1834 dans la Revue de Paris. Il s'inspire d'un fait réel : un détenu de Clairvaux qui a tué un gardien-chef et a été exécuté en 1832.",
          "Cinq ans après « Le Dernier Jour d'un condamné », il reprend son combat contre la peine de mort et contre une justice qui ne regarde pas les causes du crime.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Le texte a deux parties inégales : un récit, puis un discours. Le récit suit l'ordre des faits : vol, prison, séparation, meurtre, procès, exécution.",
          "Le discours final élargit l'histoire d'un homme à toute la société. Le lecteur est préparé à l'écouter par l'émotion du récit.",
        ],
      },
      {
        title: "Écriture",
        paragraphs: [
          "Le narrateur juge ouvertement : il oppose Claude, grand et calme, au directeur, petit et buté. Les images (le lion, l'aimant, le briquet) rendent ces caractères faciles à retenir.",
          "La fin utilise les procédés de l'éloquence : apostrophes aux députés, répétitions, impératifs, questions.",
        ],
      },
      {
        title: "Pour aller plus loin",
        paragraphs: [
          "Hugo n'excuse pas le meurtre : il demande que l'on comprenne ce qui l'a produit. C'est la différence entre justifier et expliquer.",
          "On peut rapprocher ce texte des « Misérables » : Jean Valjean est aussi condamné pour un vol né de la faim.",
        ],
      },
    ],
    passages: [
      { title: "Le portrait", quote: "C’était une belle tête. On va voir ce que la société en a fait.", comment: "La seconde phrase annonce la thèse : le malheur de Claude vient de la société.", page: 2 },
      { title: "La demande", quote: "Monsieur, poursuivit Claude, j’ai besoin d’Albin pour vivre.", comment: "La phrase est simple et directe : il s'agit de survie, pas d'un caprice.", page: 5 },
      { title: "La sentence", quote: "Je juge quelqu’un.", comment: "Claude prend la place du juge : le récit inverse les rôles avant le procès.", page: 6 },
      { title: "L'exécution", quote: "cette noble et intelligente tête était tombée.", comment: "Les adjectifs reprennent le portrait du début et condamnent la peine.", page: 14 },
      { title: "L'appel aux députés", quote: "Vous avez trop de forçats, vous avez trop de prostituées.", comment: "La répétition de « trop » transforme le récit en discours politique.", page: 16 },
    ],
    questions: [
      { question: "En quoi Claude Gueux est-il un texte engagé ?", plan: ["Un récit tiré d'un fait réel.", "Un narrateur qui prend parti.", "Un discours adressé à ceux qui font les lois."] },
      { question: "Le directeur est-il responsable de sa propre mort ? Discutez.", plan: ["Son obstination et ses refus répétés.", "Le choix de la violence reste celui de Claude.", "La responsabilité d'un système qui laisse faire."] },
      { question: "L'éducation peut-elle remplacer la punition ?", plan: ["La thèse de Hugo : instruire pour prévenir.", "Ce que la punition seule ne règle pas.", "Les limites : toute faute ne vient pas de l'ignorance."] },
    ],
  },
  checked: "2026-12-31",
};
