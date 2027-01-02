// Parcours de révision (/preparer/<slug>) : planning, résumé par partie, quiz avec preuve,
// citations par thème, oral et fiche à imprimer.
// `page` est la page du PDF du site (#page=N). Chaque preuve et chaque citation est contrôlée par
// scripts/check-study-paths.mjs : à relancer si le PDF du livre est remplacé.

import { ANTIGONE } from "./study-path-antigone";
import { CANDIDE } from "./study-path-candide";
import { THE_SIGN_OF_FOUR } from "./study-path-sign-of-four";
import { CAHIER_DE_DOUAI } from "./study-path-cahier-de-douai";
import { LE_MENTEUR } from "./study-path-le-menteur";
import { BADINE } from "./study-path-badine";
import { POT_BOUILLE } from "./study-path-pot-bouille";
import { CHRISTMAS_CAROL } from "./study-path-christmas-carol";
import { DERNIER_JOUR } from "./study-path-dernier-jour";
import { VENUS_D_ILLE } from "./study-path-venus-d-ille";
import { BOULE_DE_SUIF } from "./study-path-boule-de-suif";
import { LE_HORLA } from "./study-path-horla";
import { L_AVARE } from "./study-path-avare";
import { CHEVALIER_DOUBLE } from "./study-path-chevalier";
import { MACBETH } from "./study-path-macbeth";
import { OTHELLO } from "./study-path-othello";
import { KING_LEAR } from "./study-path-king-lear";
import { AS_YOU_LIKE_IT } from "./study-path-as-you-like-it";
import { MRS_WARREN } from "./study-path-mrs-warren";
import { OEDIPUS_THE_KING } from "./study-path-oedipus";
import { GOOSEBERRIES } from "./study-path-gooseberries";
import { THE_GREAT_GATSBY } from "./study-path-gatsby";
import { SILAS_MARNER } from "./study-path-silas-marner";
import { DOM_CASMURRO } from "./study-path-dom-casmurro";
import { ESAU_E_JACO } from "./study-path-esau-e-jaco";
import { PRIDE_AND_PREJUDICE } from "./study-path-pride-and-prejudice";
import { THE_SCARLET_LETTER } from "./study-path-the-scarlet-letter";
import { FRANKENSTEIN } from "./study-path-frankenstein";
import { GREAT_EXPECTATIONS } from "./study-path-great-expectations";
import { HUCKLEBERRY_FINN } from "./study-path-huckleberry-finn";
import { HEART_OF_DARKNESS } from "./study-path-heart-of-darkness";
import { LE_TARTUFFE } from "./study-path-le-tartuffe";
import { ZADIG } from "./study-path-zadig";
import { MARIA_CHAPDELAINE } from "./study-path-maria-chapdelaine";
import { CRIME_AND_PUNISHMENT } from "./study-path-crime-and-punishment";
import { WUTHERING_HEIGHTS } from "./study-path-wuthering-heights";
import { DRACULA } from "./study-path-dracula";
import { THE_AGE_OF_INNOCENCE } from "./study-path-age-of-innocence";
import { JANE_EYRE } from "./study-path-jane-eyre";
import { LADY_AUDLEYS_SECRET } from "./study-path-lady-audley";
import { FABLES } from "./study-path-fables";
import { GERMINAL } from "./study-path-germinal";
import { ROUGE_ET_NOIR } from "./study-path-rouge-et-noir";
import { MADAME_BOVARY } from "./study-path-madame-bovary";
import { CLAUDE_GUEUX } from "./study-path-claude-gueux";
import { LA_FICELLE } from "./study-path-la-ficelle";
import { BOURGEOIS_GENTILHOMME } from "./study-path-bourgeois-gentilhomme";
import { PERE_GORIOT } from "./study-path-pere-goriot";
import { AUX_CHAMPS } from "./study-path-aux-champs";
import { MEDECIN_MALGRE_LUI } from "./study-path-medecin";
import { JEKYLL } from "./study-path-jekyll";
import { TWELFTH_NIGHT } from "./study-path-twelfth-night";
import { ANTONY_CLEOPATRA } from "./study-path-antony-cleopatra";
import { ANTERO_SONETOS } from "./study-path-antero-sonetos";
import { FREI_LUIS } from "./study-path-frei-luis";
import { OS_LUSIADAS } from "./study-path-os-lusiadas";
import { AMOR_DE_PERDICAO } from "./study-path-amor-de-perdicao";
import { OS_MAIAS } from "./study-path-os-maias";
import { A_CIDADE_E_AS_SERRAS } from "./study-path-a-cidade-e-as-serras";
import { A_ILUSTRE_CASA_DE_RAMIRES } from "./study-path-a-ilustre-casa-de-ramires";
import { LUCES_DE_BOHEMIA } from "./study-path-luces-de-bohemia";
import { LA_VIDA_ES_SUENO } from "./study-path-la-vida-es-sueno";
import { LOS_PAZOS_DE_ULLOA } from "./study-path-los-pazos-de-ulloa";
import { DON_QUIJOTE } from "./study-path-don-quijote";
import { DER_ZERBROCHNE_KRUG } from "./study-path-der-zerbrochne-krug";
import { DIVINA_COMMEDIA_INFERNO } from "./study-path-divina-commedia-inferno";
import { I_PROMESSI_SPOSI } from "./study-path-i-promessi-sposi";
import { CANTI_LEOPARDI } from "./study-path-canti-leopardi";
import { FUENTEOVEJUNA } from "./study-path-fuenteovejuna";
import { SERVITUDE_VOLONTAIRE } from "./study-path-servitude-volontaire";
import { ROMANCERO_GITANO } from "./study-path-romancero-gitano";
import { LA_REGENTA } from "./study-path-la-regenta";
import { ANTOLOGIA_SIGLO_DE_ORO } from "./study-path-antologia-siglo-de-oro";
import { UN_COEUR_SIMPLE } from "./study-path-un-coeur-simple";
import { LA_MORTE } from "./study-path-la-morte";
import { CYRANO_DE_BERGERAC } from "./study-path-cyrano-de-bergerac";
import { HERNANI } from "./study-path-hernani";
import { LORENZACCIO } from "./study-path-lorenzaccio";
import { LA_PEAU_DE_CHAGRIN } from "./study-path-la-peau-de-chagrin";
import { LES_FLEURS_DU_MAL } from "./study-path-les-fleurs-du-mal";
import { JACQUES_LE_FATALISTE } from "./study-path-jacques-le-fataliste";
import { MANON_LESCAUT } from "./study-path-manon-lescaut";
import { LES_CONTEMPLATIONS } from "./study-path-les-contemplations";
import { MIDSUMMER_NIGHTS_DREAM } from "./study-path-midsummer-night-s-dream";
import { MANSFIELD_PARK } from "./study-path-mansfield-park";
import { LETTRES_PERUVIENNE } from "./study-path-lettres-d-une-peruvienne";
import { withAnalysis } from "./study-analyses-fr";
import { withSchema } from "./study-schemas";

export interface StudyPart {
  title: string;
  /** Premier et dernier chapitre (à partir de 1), pour un texte suivi */
  from?: number;
  to?: number;
  /** Ou la liste des unités (à partir de 1), pour un recueil regroupé par thème */
  units?: number[];
  summary: string;
  points: string[];
}

export interface StudyQuestion {
  question: string;
  options: string[];
  answer: number;
  page: number;
  /** Phrase du livre qui donne la réponse ; le passage décisif est entre astérisques */
  proof: string;
}

export interface StudyQuote {
  start: string;
  /** Fin de la citation, à retrouver de mémoire */
  end: string;
  page: number;
  theme: string;
  /** Sens de la citation, quand le parcours est lu dans une autre langue que le livre */
  meaning?: string;
  /** À quoi sert la citation dans une réponse */
  use: string;
}

export interface StudyOral {
  question: string;
  hints: { label: string; text: string; page: number }[];
}

/** Analyse littéraire (lycée et université). Les citations des passages sont contrôlées dans le PDF. */
export interface StudyAnalysis {
  sections: { title: string; paragraphs: string[] }[];
  passages: { title: string; page: number; quote: string; meaning?: string; comment: string }[];
  questions: { question: string; plan: string[] }[];
}

export interface StudySchema {
  /** Les trois personnages au centre du livre, et ce qui relie le 1er au 2e puis le 2e au 3e */
  main?: [StudyPerson, StudyPerson, StudyPerson];
  links?: [string, string];
  crime?: { text: string; chapter: number };
  others?: StudyPerson[];
  /** Grands moments, avec leurs chapitres (à partir de 1) */
  timeline?: { title: string; text: string; from: number; to: number }[];
  themes: { name: string; scenes: { label: string; chapter: number }[] }[];
}

export interface StudyPerson {
  name: string;
  role: string;
}

export interface StudyPath {
  /** Langue du parcours et de son interface : français si absent */
  lang?: "en" | "pt" | "es" | "it" | "de" | "ar";
  /** Langue des citations, si le parcours est traduit (study-translations) */
  textLang?: string;
  /** Recueil : les unités sont désignées par leur titre */
  isCollection?: boolean;
  bookSlug: string;
  /** Nom du PDF s'il diffère de l'adresse du livre (contrôle local) */
  pdfFile?: string;
  title: string;
  author: string;
  year: number;
  /** Affiché à la place de l'année, pour une anthologie */
  period?: string;
  /** Examen concerné, avec sa source */
  exam: string;
  theme: string;
  source?: { label: string; url: string };
  metaTitle: string;
  metaDescription: string;
  lead: string;
  /** Nom d'une unité de lecture : « Chapitre » si absent (poème, scène…) */
  unit?: { one: string; many: string };
  /** Nom de chaque unité (titre du poème, numéro de scène) ; sinon chiffres romains */
  unitNames?: string[];
  /** Page où commence chaque chapitre */
  chapterPages: number[];
  /** Page où finit chaque unité, quand on ne lit que des chapitres choisis (ou que les noms d'unités se lisent un par un) */
  chapterEnds?: number[];
  /** Premiers mots de chaque unité quand le texte n'a pas de titres de chapitre (scripts/fill-study-pages.mjs) */
  unitStarts?: string[];
  lastPage: number;
  parts: StudyPart[];
  quiz: StudyQuestion[];
  quotes: StudyQuote[];
  oral: StudyOral[];
  sheet: {
    story: string;
    people: { name: string; text: string }[];
    themes: { name: string; text: string }[];
    /** Rang des citations à retenir en priorité */
    quotes: number[];
    passages: { name: string; page: number }[];
  };
  article?: { slug: string; label: string };
  analysis?: StudyAnalysis;
  schema?: StudySchema;
  /** Date de la dernière vérification du programme et des pages */
  checked: string;
}

const PATHS: Record<string, StudyPath> = {
  "lettres-d-une-peruvienne": LETTRES_PERUVIENNE,
  "mansfield-park": MANSFIELD_PARK,
  "midsummer-night-s-dream": MIDSUMMER_NIGHTS_DREAM,
  "les-contemplations": LES_CONTEMPLATIONS,
  "manon-lescaut": MANON_LESCAUT,
  "jacques-le-fataliste": JACQUES_LE_FATALISTE,
  "les-fleurs-du-mal": LES_FLEURS_DU_MAL,
  "la-peau-de-chagrin": LA_PEAU_DE_CHAGRIN,
  "lorenzaccio": LORENZACCIO,
  "hernani": HERNANI,
  "cyrano-de-bergerac": CYRANO_DE_BERGERAC,
  "la-morte": LA_MORTE,
  "un-coeur-simple": UN_COEUR_SIMPLE,
  "candide": CANDIDE,
  "don-quijote": DON_QUIJOTE,
  "la-vida-es-sueno": LA_VIDA_ES_SUENO,
  "fuenteovejuna": FUENTEOVEJUNA,
  "romancero-gitano": ROMANCERO_GITANO,
  "la-regenta": LA_REGENTA,
  "antologia-poetica-siglo-de-oro": ANTOLOGIA_SIGLO_DE_ORO,
  "discours-de-la-servitude-volontaire": SERVITUDE_VOLONTAIRE,
  "los-pazos-de-ulloa": LOS_PAZOS_DE_ULLOA,
  "luces-de-bohemia": LUCES_DE_BOHEMIA,
  "der-zerbrochne-krug": DER_ZERBROCHNE_KRUG,
  "divina-commedia-inferno": DIVINA_COMMEDIA_INFERNO,
  "i-promessi-sposi": I_PROMESSI_SPOSI,
  "canti-leopardi": CANTI_LEOPARDI,
  "the-sign-of-four": THE_SIGN_OF_FOUR,
  "antigone": ANTIGONE,
  "a-christmas-carol": CHRISTMAS_CAROL,
  "cahier-de-douai": CAHIER_DE_DOUAI,
  "le-dernier-jour-d-un-condamne": DERNIER_JOUR,
  "la-venus-d-ille": VENUS_D_ILLE,
  "aux-champs": AUX_CHAMPS,
  "le-pere-goriot": PERE_GORIOT,
  "le-bourgeois-gentilhomme": BOURGEOIS_GENTILHOMME,
  "la-ficelle": LA_FICELLE,
  "claude-gueux": CLAUDE_GUEUX,
  "madame-bovary": MADAME_BOVARY,
  "le-rouge-et-le-noir": ROUGE_ET_NOIR,
  "germinal": GERMINAL,
  "fables-de-la-fontaine": FABLES,
  "lady-audleys-secret": LADY_AUDLEYS_SECRET,
  "jane-eyre": JANE_EYRE,
  "the-age-of-innocence": THE_AGE_OF_INNOCENCE,
  "dracula": DRACULA,
  "wuthering-heights": WUTHERING_HEIGHTS,
  "silas-marner": SILAS_MARNER,
  "dom-casmurro": DOM_CASMURRO,
  "esau-e-jaco": ESAU_E_JACO,
  "pride-and-prejudice": PRIDE_AND_PREJUDICE,
  "the-scarlet-letter": THE_SCARLET_LETTER,
  "frankenstein": FRANKENSTEIN,
  "great-expectations": GREAT_EXPECTATIONS,
  "huckleberry-finn": HUCKLEBERRY_FINN,
  "heart-of-darkness": HEART_OF_DARKNESS,
  "le-tartuffe": LE_TARTUFFE,
  "zadig": ZADIG,
  "maria-chapdelaine": MARIA_CHAPDELAINE,
  "crime-and-punishment": CRIME_AND_PUNISHMENT,
  "the-great-gatsby": THE_GREAT_GATSBY,
  "gooseberries": GOOSEBERRIES,
  "oedipus-the-king": OEDIPUS_THE_KING,
  "mrs-warren": MRS_WARREN,
  "as-you-like-it": AS_YOU_LIKE_IT,
  "king-lear": KING_LEAR,
  "othello": OTHELLO,
  "macbeth": MACBETH,
  "le-chevalier-double": CHEVALIER_DOUBLE,
  "l-avare": L_AVARE,
  "le-horla": LE_HORLA,
  "boule-de-suif": BOULE_DE_SUIF,
  "le-medecin-malgre-lui": MEDECIN_MALGRE_LUI,
  "jekyll-and-hyde": JEKYLL,
  "twelfth-night": TWELFTH_NIGHT,
  "antony-and-cleopatra": ANTONY_CLEOPATRA,
  "le-menteur": LE_MENTEUR,
  "on-ne-badine-pas-avec-l-amour": BADINE,
  "pot-bouille": POT_BOUILLE,
  "frei-luis-de-sousa": FREI_LUIS,
  "os-lusiadas": OS_LUSIADAS,
  "amor-de-perdicao": AMOR_DE_PERDICAO,
  "os-maias": OS_MAIAS,
  "a-cidade-e-as-serras": A_CIDADE_E_AS_SERRAS,
  "a-ilustre-casa-de-ramires": A_ILUSTRE_CASA_DE_RAMIRES,
  "sonetos-antero-de-quental": ANTERO_SONETOS,
  "therese-raquin": {
    bookSlug: "therese-raquin",
    title: "Thérèse Raquin",
    author: "Émile Zola",
    year: 1867,
    exam: "Bac de français 2027, voie technologique",
    theme: "Anatomie des passions",
    source: {
      label: "document Éduscol sur Thérèse Raquin",
      url: "https://eduscol.education.gouv.fr/sites/default/files/document/ra26lyceet1francaisemilezolaoeuvreparcourspdf-126005.pdf",
    },
    metaTitle: "Réviser Thérèse Raquin : planning, quiz et oral du bac",
    metaDescription:
      "Préparez Thérèse Raquin pour le bac 2027 : planning de lecture selon votre date, quiz de 20 questions avec la page du livre, citations, oral et fiche à imprimer.",
    lead: "Lisez le roman, vérifiez que vous l'avez compris et entraînez-vous pour l'oral. Chaque réponse renvoie à la bonne page du livre.",
    chapterPages: [
      2, 4, 7, 10, 12, 15, 17, 21, 24, 28, 30, 36, 39, 42, 44, 45, 49, 53, 55, 61, 63, 70, 73, 75, 79, 83, 88, 91, 95, 100, 104,
      109,
    ],
    lastPage: 112,
    parts: [
      {
        title: "Une vie enterrée",
        from: 1,
        to: 4,
        summary:
          "Thérèse a grandi dans la chambre de malade de son cousin Camille, et on la marie avec lui. La famille quitte Vernon pour une mercerie sombre du passage du Pont-Neuf, à Paris.",
        points: [
          "Le décor annonce la mort : boutique humide, fosse, caveau.",
          "Thérèse se tait. Personne ne devine sa colère.",
          "Le jeudi, les invités jouent aux dominos et ne voient rien.",
        ],
      },
      {
        title: "La passion et l'idée du crime",
        from: 5,
        to: 10,
        summary:
          "Camille ramène Laurent, un ami d'enfance. Thérèse devient sa maîtresse. Quand ils ne peuvent plus se voir, Laurent décide de tuer Camille.",
        points: [
          "La liaison commence par un calcul de Laurent.",
          "Le portrait raté de Camille le montre déjà comme un noyé.",
          "Michaud parle des crimes impunis devant les futurs coupables.",
        ],
      },
      {
        title: "Le meurtre et son succès",
        from: 11,
        to: 15,
        summary:
          "À Saint-Ouen, Laurent jette Camille à l'eau pendant une promenade en barque. Tout le monde croit à un accident.",
        points: [
          "Camille mord Laurent au cou : la trace ne partira pas.",
          "Laurent cherche le corps chaque matin à la Morgue.",
          "Les soirées du jeudi reprennent vite, comme avant.",
        ],
      },
      {
        title: "Le mariage avec un mort",
        from: 16,
        to: 23,
        summary:
          "Après plus d'un an, Thérèse et Laurent se marient. La nuit de noces est une nuit de terreur : ils sentent le noyé entre eux.",
        points: [
          "Ils ont tué pour être ensemble et ne se désirent plus.",
          "Leurs proches croient avoir eu eux-mêmes l'idée du mariage.",
          "Zola parle de nerfs et de peur, pas de vrai remords.",
        ],
      },
      {
        title: "La mère sait tout",
        from: 24,
        to: 28,
        summary:
          "Mme Raquin devient paralysée. Une nuit, les époux parlent du crime devant elle. Elle essaie de les dénoncer, mais sa main retombe.",
        points: [
          "Laurent peint mieux, mais toutes ses têtes ressemblent à Camille.",
          "Seuls les yeux de Mme Raquin vivent encore.",
          "Les invités lisent son message de travers.",
        ],
      },
      {
        title: "La chute",
        from: 29,
        to: 32,
        summary:
          "Les époux se haïssent et ont peur d'être trahis. Chacun prépare la mort de l'autre. Ils le découvrent et partagent le poison.",
        points: [
          "Thérèse demande pardon, d'abord par calcul.",
          "La débauche ne leur apporte aucun oubli.",
          "Mme Raquin les regarde morts jusqu'au lendemain.",
        ],
      },
    ],
    quiz: [
      {
        question: "Dans quelle ville Mme Raquin tenait-elle sa première boutique ?",
        options: ["Rouen", "Vernon", "Mantes"],
        answer: 1,
        page: 4,
        proof: "Mme Raquin était une ancienne mercière de *Vernon*.",
      },
      {
        question: "Où Thérèse est-elle née ?",
        options: ["À Paris", "À Vernon", "À Oran"],
        answer: 2,
        page: 5,
        proof: "Elle sut vaguement que la chère petite était *née à Oran*",
      },
      {
        question: "Où Camille travaille-t-il à Paris ?",
        options: ["Au chemin de fer d'Orléans", "Dans une banque", "Chez un marchand de toile"],
        answer: 0,
        page: 9,
        proof: "Enfin, il entra dans l'administration du *chemin de fer d'Orléans*.",
      },
      {
        question: "Quel soir la famille Raquin reçoit-elle ses amis ?",
        options: ["Le samedi", "Le jeudi", "Le dimanche"],
        answer: 1,
        page: 10,
        proof: "Un jour sur sept, *le jeudi soir*, la famille Raquin recevait.",
      },
      {
        question: "Quel métier exerçait Michaud ?",
        options: ["Médecin", "Juge", "Commissaire de police"],
        answer: 2,
        page: 10,
        proof: "Mme Raquin retrouva à Paris un de ses vieux amis, *le commissaire de police Michaud*",
      },
      {
        question: "Qui est François ?",
        options: ["Le chat de la maison", "Un invité du jeudi", "Un collègue de Camille"],
        answer: 0,
        page: 11,
        proof: "Elle prenait sur elle François, *le gros chat tigré* que Mme Raquin avait apporté de Vernon",
      },
      {
        question: "À quoi ressemble Camille sur le portrait peint par Laurent ?",
        options: ["À son père", "À un enfant", "À un noyé"],
        answer: 2,
        page: 17,
        proof: "le visage de Camille ressemblait à *la face verdâtre d'un noyé*",
      },
      {
        question: "Que fait Camille avant d'être jeté à l'eau ?",
        options: ["Il mord Laurent au cou", "Il frappe Thérèse", "Il saute de la barque"],
        answer: 0,
        page: 35,
        proof: "sa victime, folle de rage et d'épouvante, se tordit, *avança les dents et les enfonça dans ce cou*.",
      },
      {
        question: "Que fait Laurent chaque matin, après le crime ?",
        options: ["Il va prier à l'église", "Il passe par la Morgue", "Il retourne à Saint-Ouen"],
        answer: 1,
        page: 40,
        proof: "Laurent se donna la tâche de *passer chaque matin par la Morgue*, en se rendant à son bureau.",
      },
      {
        question: "Qui dit à Laurent : « Marions-nous » ?",
        options: ["Mme Raquin", "Michaud", "Thérèse"],
        answer: 2,
        page: 49,
        proof: "Elle sembla hésiter; puis d'un ton brusque: *--Marions-nous, je serai à toi.*",
      },
      {
        question: "Quel remède Michaud conseille-t-il pour la tristesse de Thérèse ?",
        options: ["Un voyage", "Un mari", "Un médecin"],
        answer: 1,
        page: 56,
        proof: "*Elle a besoin d'un mari*; cela se voit dans ses yeux.",
      },
      {
        question: "Pendant la nuit de noces, quel objet terrifie Laurent ?",
        options: ["Le portrait de Camille", "Une lettre de Camille", "Un couteau"],
        answer: 0,
        page: 67,
        proof: "*--C'est son portrait*, murmura-t-elle à voix basse",
      },
      {
        question: "Selon le narrateur, de quoi souffre Laurent ?",
        options: ["D'un vrai regret", "De la pauvreté", "De la peur, dans son corps"],
        answer: 2,
        page: 70,
        proof: "Ses remords étaient *purement physiques*.",
      },
      {
        question: "Que remarque l'ami peintre devant les toiles de Laurent ?",
        options: ["Elles sont copiées", "Toutes les têtes se ressemblent", "Elles sont trop sombres"],
        answer: 1,
        page: 82,
        proof: "c'est que toutes tes études ont un air de famille. *Ces cinq têtes se ressemblent.*",
      },
      {
        question: "Quels mots Mme Raquin réussit-elle à tracer ?",
        options: ["« Thérèse et Laurent ont »", "« Ils ont tué Camille »", "« Mes enfants »"],
        answer: 0,
        page: 90,
        proof: "Le vieux Michaud lut à haute voix: --« _*Thérèse et Laurent ont*_... »",
      },
      {
        question: "Comment Grivet complète-t-il cette phrase ?",
        options: ["« ... menti à tous »", "« ... faim et soif »", "« ... bien soin de moi »"],
        answer: 2,
        page: 90,
        proof: "Elle a voulu dire: « Thérèse et Laurent ont *bien soin de moi*. »",
      },
      {
        question: "Comment Laurent tue-t-il le chat ?",
        options: ["Il l'empoisonne", "Il le jette contre un mur", "Il le noie"],
        answer: 1,
        page: 104,
        proof: "puis *l'envoya de toute la force de son bras contre la muraille* noire d'en face.",
      },
      {
        question: "Quel poison Laurent choisit-il ?",
        options: ["L'arsenic", "La ciguë", "L'acide prussique"],
        answer: 2,
        page: 109,
        proof: "un petit flacon de grès, contenant de *l'acide prussique*.",
      },
      {
        question: "Et Thérèse, quelle arme prépare-t-elle le même jour ?",
        options: ["Un grand couteau de cuisine", "Des ciseaux", "Un pistolet"],
        answer: 0,
        page: 109,
        proof: "Thérèse profita de l'absence de Laurent pour faire repasser *un grand couteau de cuisine*",
      },
      {
        question: "Comment les deux époux meurent-ils ?",
        options: ["Laurent tue Thérèse", "Ils partagent le poison", "Michaud les fait arrêter"],
        answer: 1,
        page: 111,
        proof: "*Thérèse prit le verre, le vida à moitié et le tendit à Laurent* qui l'acheva d'un trait.",
      },
    ],
    quotes: [
      {
        start: "il lui semblait qu'elle descendait dans la terre grasse",
        end: "d'une fosse",
        page: 8,
        theme: "Enfermement",
        use: "Pour montrer que le décor joue un rôle : Thérèse entre dans la boutique comme dans une tombe.",
      },
      {
        start: "elle se croyait enfouie au fond d'un caveau, en compagnie de",
        end: "cadavres mécaniques",
        page: 11,
        theme: "Enfermement",
        use: "Pour parler des jeudis : les invités bougent, mais Thérèse ne les sent pas vivants.",
      },
      {
        start: "Ils ont fait de moi une hypocrite",
        end: "et une menteuse",
        page: 19,
        theme: "Enfermement",
        use: "Pour défendre Thérèse : elle accuse la famille qui l'a élevée.",
      },
      {
        start: "Que de crimes restent inconnus! que d'assassins échappent",
        end: "à la justice des hommes!",
        page: 28,
        theme: "Crime",
        use: "Pour l'ironie de Zola : l'ancien policier donne du courage à ceux qui vont tuer.",
      },
      {
        start: "La Morgue est un spectacle à la portée",
        end: "de toutes les bourses",
        page: 41,
        theme: "Regard",
        use: "Pour la critique de la société : la foule vient voir les morts comme on va au théâtre.",
      },
      {
        start: "L'amant donnait de son sang,",
        end: "l'amante de ses nerfs",
        page: 70,
        theme: "Corps et peur",
        use: "Pour le parcours « Anatomie des passions » : l'amour est décrit comme un échange entre deux corps.",
      },
      {
        start: "Ses remords étaient",
        end: "purement physiques.",
        page: 70,
        theme: "Corps et peur",
        use: "Pour répondre à « Laurent regrette-t-il ? » : non, son corps a peur, sa conscience se tait.",
      },
      {
        start: "Et il eut",
        end: "cinq Camille devant lui",
        page: 82,
        theme: "Regard",
        use: "Pour le fantastique : le peintre est trahi par sa propre main.",
      },
      {
        start: "Ce sont mes enfants",
        end: "qui ont tué mon enfant",
        page: 87,
        theme: "Crime",
        use: "Pour le tragique : un seul mot de tendresse désigne les coupables et la victime.",
      },
      {
        start: "ne pouvant se rassasier les yeux,",
        end: "les écrasant de regards lourds",
        page: 112,
        theme: "Regard",
        use: "Pour conclure : la justice n'a rien vu, c'est une femme muette qui tient sa vengeance.",
      },
    ],
    oral: [
      {
        question: "Thérèse est-elle coupable, victime, ou les deux ?",
        hints: [
          { label: "Victime", text: "On l'a étouffée pendant toute son enfance. Elle le dit elle-même.", page: 19 },
          { label: "Coupable", text: "Pendant la noyade, Camille l'appelle. Elle ne l'aide pas.", page: 35 },
          { label: "Pour conclure", text: "Le narrateur ne la juge pas : il explique sa conduite par les nerfs.", page: 70 },
        ],
      },
      {
        question: "Les personnages sont-ils libres de leurs actes ?",
        hints: [
          { label: "Peu libres", text: "Le narrateur explique leur conduite par le sang et les nerfs.", page: 70 },
          { label: "Pourtant, ils calculent", text: "Laurent pèse les avantages de la liaison avant de commencer.", page: 16 },
          { label: "Pour conclure", text: "Avant le meurtre, la passion le pousse, mais il réfléchit aussi à son intérêt.", page: 27 },
        ],
      },
      {
        question: "Mme Raquin vous inspire-t-elle de la pitié ou de la peur ?",
        hints: [
          { label: "De la pitié", text: "Paralysée, elle apprend que ses « enfants » ont tué son fils.", page: 87 },
          { label: "De la peur", text: "Elle renonce à mourir : elle veut voir la fin des coupables.", page: 100 },
          { label: "Pour conclure", text: "Son regard remplace le tribunal, jusqu'à la dernière ligne.", page: 112 },
        ],
      },
      {
        question: "Est-ce un roman scientifique ou un roman d'épouvante ?",
        hints: [
          { label: "Scientifique", text: "Zola parle de nerfs, de sang et d'organisme, comme un médecin.", page: 70 },
          { label: "D'épouvante", text: "Le portrait, dans l'ombre, prend le visage du noyé.", page: 68 },
          { label: "Pour conclure", text: "Le roman promet une analyse froide et provoque l'effroi.", page: 82 },
        ],
      },
    ],
    sheet: {
      story:
        "Thérèse, mariée sans amour à son cousin Camille, prend Laurent pour amant. Ils noient Camille et font croire à un accident. Mariés, ils sont hantés par le mort et se haïssent. Sous les yeux de Mme Raquin, paralysée, ils s'empoisonnent.",
      people: [
        { name: "Thérèse", text: "nerveuse, étouffée, silencieuse" },
        { name: "Laurent", text: "sanguin, paresseux, calculateur" },
        { name: "Camille", text: "fragile, plus présent mort que vivant" },
        { name: "Mme Raquin", text: "muette, elle sait tout" },
      ],
      themes: [
        { name: "L'enfermement", text: "la boutique, le caveau" },
        { name: "Le corps", text: "la morsure, les nerfs" },
        { name: "Le regard", text: "le chat, les portraits, la mère" },
        { name: "La comédie sociale", text: "les jeudis" },
      ],
      quotes: [0, 1, 6, 8, 9],
      passages: [
        { name: "La noyade", page: 34 },
        { name: "La Morgue", page: 40 },
        { name: "La mort des époux", page: 111 },
      ],
    },
    article: {
      slug: "therese-raquin-zola-resume-analyse-bac-francais",
      label: "Lire le guide complet : les 32 chapitres résumés et l'analyse",
    },
    checked: "2026-12-30",
  },
};

/** Tous les parcours, y compris ceux dont les pages n'ont pas encore été relevées (scripts). */
export const ALL_STUDY_PATHS: Record<string, StudyPath> = Object.fromEntries(
  Object.entries(PATHS).map(([slug, path]) => [slug, withSchema(slug, withAnalysis(slug, path))])
);

/** Parcours publiables : un parcours sans pages (lastPage à 0) attend scripts/fill-study-pages.mjs. */
export const STUDY_PATHS: Record<string, StudyPath> = Object.fromEntries(
  Object.entries(ALL_STUDY_PATHS).filter(([, path]) => path.lastPage > 0)
);
