// Textes anglais et portugais de la page /preparer (le français est dans study-programmes.ts,
// les autres langues dans study-programmes-es.ts, -it.ts, -de.ts, -nl.ts, -ar.ts, -ru.ts, -tr.ts, -zh.ts et -ja.ts).
// Toute nouvelle liste ou note doit être ajoutée ici : scripts/check-programmes-i18n.mjs
// signale les oublis.
import { STUDY_PROGRAMMES, type StudyProgramme } from "./study-programmes";
import type { StudyHomeUi } from "./study-home-i18n";
import { AR } from "./study-programmes-ar";
import { NOTES_DE, TEXTS_DE } from "./study-programmes-de";
import { NOTES_ES, TEXTS_ES } from "./study-programmes-es";
import { NOTES_IT, TEXTS_IT } from "./study-programmes-it";
import { JA } from "./study-programmes-ja";
import { NL } from "./study-programmes-nl";
import { RU } from "./study-programmes-ru";
import { TR } from "./study-programmes-tr";
import { ZH } from "./study-programmes-zh";

/** Langues dans lesquelles la page est traduite. Indexation : celle du site (INDEXED_LOCALES, src/i18n/seo.ts). */
export const PROGRAMMES_LOCALES = ["fr", "en", "pt", "es", "it", "de", "nl", "ar", "ru", "tr", "zh", "ja"] as const;
export type ProgrammesLocale = (typeof PROGRAMMES_LOCALES)[number];
type Translated = Exclude<ProgrammesLocale, "fr">;

export const isProgrammesLocale = (l: string): l is ProgrammesLocale =>
  (PROGRAMMES_LOCALES as readonly string[]).includes(l);

interface Ui {
  metaTitle: (countries: number) => string;
  metaDescription: (countries: number) => string;
  crumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  count: (n: number) => string;
  toc: string;
  source: string;
  study: string;
  read: string;
  soon: string;
  protectedWork: string;
  outro: string;
  outroLink: string;
  /** « {pays} : {titre} » */
  sep: string;
}

export const PROGRAMMES_UI: Record<ProgrammesLocale, Ui> = {
  fr: {
    metaTitle: (n) => `Réviser les œuvres au programme : bac de français et programmes de ${n} pays`,
    metaDescription: (n) =>
      `Les œuvres au programme dans ${n} pays, de la France au Maroc, du Québec au Brésil et à l'Afrique de l'Ouest, avec la source officielle quand elle existe et les livres libres de droits à lire gratuitement.`,
    crumb: "Préparer l'examen",
    eyebrow: "Révisions gratuites, sans inscription",
    h1: "Je prépare mon examen de littérature",
    lead: "Choisissez votre pays et votre niveau, puis l'œuvre au programme. Pour chaque livre libre de droits, le parcours vous fait lire le texte en entier à votre rythme, vérifie que vous l'avez compris et vous entraîne à l'écrit comme à l'oral. Chaque réponse du quiz et chaque citation renvoient à la page exacte du livre, que vous pouvez lire ici gratuitement.",
    count: (n) => `${n} parcours complets en ligne, d'autres en préparation.`,
    toc: "Programmes",
    source: "Source de la liste :",
    study: "Réviser ce livre",
    read: "Lire le livre",
    soon: "Parcours bientôt",
    protectedWork: "Œuvre protégée : à lire dans votre édition",
    outro: "Les listes d'œuvres changent d'une année à l'autre : vérifiez toujours celle de votre établissement. Une œuvre manque ou une liste a changé ?",
    outroLink: "Écrivez-nous",
    sep: " : ",
  },
  en: {
    metaTitle: (n) => `Literature exam revision: set texts for GCSE, AP and ${n} countries`,
    metaDescription: (n) =>
      `Set texts and classic reading lists in ${n} countries, with the source of each list, free study guides and public domain books to read online.`,
    crumb: "Exam revision",
    eyebrow: "Free revision, no sign-up needed",
    h1: "Revise for your literature exam",
    lead: "Choose your country and level, then the book on your list. For each public domain book, the study guide helps you read the full text at your own pace, checks that you have understood it and lets you practise exam questions. Every quiz answer and every quote links to the exact page of the book, which you can read here for free.",
    count: (n) => `${n} complete study guides online, with more on the way.`,
    toc: "Programmes",
    source: "Source of the list:",
    study: "Revise this book",
    read: "Read the book",
    soon: "Study guide coming soon",
    protectedWork: "Still in copyright: use your own edition",
    outro: "Reading lists change from year to year, so always check the one given by your school. Is a book missing, or has a list changed?",
    outroLink: "Write to us",
    sep: ": ",
  },
  pt: {
    metaTitle: (n) => `Preparar o exame de literatura: obras do programa em ${n} países`,
    metaDescription: (n) =>
      `As obras do programa em ${n} países, de Portugal ao Brasil, com a fonte de cada lista, percursos de estudo gratuitos e livros em domínio público para ler em linha.`,
    crumb: "Preparar o exame",
    eyebrow: "Estudo gratuito, sem inscrição",
    h1: "Preparo o meu exame de literatura",
    lead: "Escolha o país e o nível, depois a obra do programa. Para cada livro em domínio público, o percurso ajuda a ler o texto completo ao seu ritmo, verifica se o compreendeu e treina para o exame. Cada resposta do quiz e cada citação remetem para a página exata do livro, que pode ler aqui gratuitamente.",
    count: (n) => `${n} percursos completos em linha, outros em preparação.`,
    toc: "Programas",
    source: "Fonte da lista:",
    study: "Estudar este livro",
    read: "Ler o livro",
    soon: "Percurso em breve",
    protectedWork: "Obra protegida: leia-a na sua edição",
    outro: "As listas de obras mudam de um ano para o outro: confirme sempre a da sua escola. Falta uma obra ou uma lista mudou?",
    outroLink: "Escreva-nos",
    sep: ": ",
  },
  es: {
    metaTitle: (n) => `Preparar el examen de literatura: lecturas de ${n} países`,
    metaDescription: (n) =>
      `Las lecturas de literatura en ${n} países, de España a Brasil, con la fuente de cada lista, recorridos de estudio gratuitos y libros de dominio público para leer en línea.`,
    crumb: "Preparar el examen",
    eyebrow: "Estudio gratuito, sin registro",
    h1: "Preparo mi examen de literatura",
    lead: "Elige tu país y tu nivel, y después la obra del programa. Para cada libro de dominio público, el recorrido te ayuda a leer el texto completo a tu ritmo, comprueba si lo has entendido y te entrena para el examen. Cada respuesta del test y cada cita remiten a la página exacta del libro, que puedes leer aquí gratis.",
    count: (n) => `${n} recorridos completos en línea y otros en preparación.`,
    toc: "Programas",
    source: "Fuente de la lista:",
    study: "Estudiar este libro",
    read: "Leer el libro",
    soon: "Recorrido próximamente",
    protectedWork: "Obra protegida: léela en tu edición",
    outro: "Las listas de obras cambian de un año a otro: confirma siempre la de tu centro. ¿Falta una obra o ha cambiado una lista?",
    outroLink: "Escríbenos",
    sep: ": ",
  },
  it: {
    metaTitle: (n) => `Preparare l'esame di letteratura: opere in ${n} paesi`,
    metaDescription: (n) =>
      `Le opere da studiare in ${n} paesi, dall'Italia a Malta, con la fonte di ogni lista, percorsi di studio gratuiti e libri di pubblico dominio da leggere online.`,
    crumb: "Preparare l'esame",
    eyebrow: "Studio gratuito, senza registrazione",
    h1: "Preparo il mio esame di letteratura",
    lead: "Scegli il tuo paese e il tuo livello, poi l'opera in programma. Per ogni libro di pubblico dominio, il percorso ti aiuta a leggere il testo completo al tuo ritmo, controlla se lo hai capito e ti allena per l'esame. Ogni risposta del quiz e ogni citazione rimandano alla pagina esatta del libro, che puoi leggere qui gratis.",
    count: (n) => `${n} percorsi completi online, altri in preparazione.`,
    toc: "Programmi",
    source: "Fonte della lista:",
    study: "Studiare questo libro",
    read: "Leggere il libro",
    soon: "Percorso in arrivo",
    protectedWork: "Opera protetta: leggila nella tua edizione",
    outro: "Le liste delle opere cambiano da un anno all'altro: controlla sempre quella della tua scuola. Manca un'opera o una lista è cambiata?",
    outroLink: "Scrivici",
    sep: ": ",
  },
  de: {
    metaTitle: (n) => `Literaturprüfung und Abitur: Lektüren aus ${n} Ländern`,
    metaDescription: (n) =>
      `Lektüren aus ${n} Ländern, vom deutschen Abitur bis zum französischen Bac, mit der Quelle jeder Liste, kostenlosen Lernwegen und gemeinfreien Büchern zum Online-Lesen.`,
    crumb: "Für die Prüfung lernen",
    eyebrow: "Kostenlos lernen, ohne Anmeldung",
    h1: "Ich lerne für meine Literaturprüfung",
    lead: "Wähle dein Land und deine Stufe, dann das Werk auf deiner Liste. Zu jedem gemeinfreien Buch hilft dir der Lernweg, den ganzen Text in deinem Tempo zu lesen, prüft, ob du ihn verstanden hast, und übt mit dir für die Prüfung. Jede Antwort im Quiz und jedes Zitat führt zur genauen Seite des Buches, das du hier kostenlos lesen kannst.",
    count: (n) => `${n} vollständige Lernwege online, weitere in Vorbereitung.`,
    toc: "Lektürelisten",
    source: "Quelle der Liste:",
    study: "Für dieses Buch lernen",
    read: "Buch lesen",
    soon: "Lernweg folgt bald",
    protectedWork: "Noch geschützt: Lies das Werk in deiner Ausgabe",
    outro: "Lektürelisten ändern sich von Jahr zu Jahr: Prüfe immer die Liste deiner Schule. Fehlt ein Werk oder hat sich eine Liste geändert?",
    outroLink: "Schreib uns",
    sep: ": ",
  },
  nl: NL.ui,
  ar: AR.ui,
  ru: RU.ui,
  tr: TR.ui,
  zh: ZH.ui,
  ja: JA.ui,
};

/** Langue du parcours ou du livre, quand elle diffère de celle de la page. */
export const IN_LANGUAGE: Record<Translated, Record<string, string>> = {
  en: { fr: "in French", pt: "in Portuguese", de: "in German", it: "in Italian", es: "in Spanish" },
  pt: { fr: "em francês", en: "em inglês", de: "em alemão", it: "em italiano", es: "em espanhol" },
  es: { fr: "en francés", en: "en inglés", pt: "en portugués", de: "en alemán", it: "en italiano" },
  it: { fr: "in francese", en: "in inglese", pt: "in portoghese", de: "in tedesco", es: "in spagnolo" },
  de: { fr: "auf Französisch", en: "auf Englisch", pt: "auf Portugiesisch", it: "auf Italienisch", es: "auf Spanisch" },
  nl: NL.inLanguage,
  ar: AR.inLanguage,
  ru: RU.inLanguage,
  tr: TR.inLanguage,
  zh: ZH.inLanguage,
  ja: JA.inLanguage,
};

/** Listes montrées en premier : celles des pays où l'on parle la langue de la page. */
const INTERNATIONAL = ["cambridge-o-level-2027", "cambridge-a-level-2027"];
const FIRST: Record<Translated, string[]> = {
  en: [
    "gcse-english-literature",
    "a-level-french",
    "etats-unis-ap-literature",
    "leaving-cert-irlande",
    "australie-vce-2027",
    "afrique-ouest-wassce-2030",
    "ecosse-english-2026",
  ],
  pt: ["portugal-10-ano", "portugal-11-ano", "bresil-fuvest"],
  es: ["espagne-pau-catalogne-2027", "espagne-pau-baleares-2027", "espagne-pau-pays-basque-2027", "espagne-pau-canaries-2027", "espagne-bachibac-2027"],
  it: ["italie-licei", "malte-am-italien-2027"],
  de: ["abitur-allemagne"],
  ar: ["maroc-tronc-commun", "maroc-1-bac", "maroc-2-bac", "college-maroc", "universite-maroc"],
  // Pas de liste de pays dans ces langues : les examens internationaux d'abord
  nl: INTERNATIONAL,
  ru: INTERNATIONAL,
  tr: INTERNATIONAL,
  zh: INTERNATIONAL,
  ja: INTERNATIONAL,
};

export interface ProgrammeText {
  country: string;
  title: string;
  level: string;
  intro: string;
  sourceLabel?: string;
}

/** Tous les textes d'une langue, quand ils tiennent dans un seul fichier. */
export interface ProgrammesLanguage {
  ui: Ui;
  inLanguage: Record<string, string>;
  home: StudyHomeUi;
  texts: Record<string, ProgrammeText>;
  notes: Record<string, string>;
}

const TEXTS: Record<Translated, Record<string, ProgrammeText>> = {
  en: {
    "bac-france-2027": {
      country: "France",
      title: "Bac de français 2027",
      level: "Year before the final year of lycée, general and technological tracks",
      intro:
        "Twelve works are set for the French literature exam taken a year before the end of school, in four areas of study. The study guides for these books are in French, like the exam.",
    },
    "college-france": {
      country: "France",
      title: "Collège: classics often studied",
      level: "Lower secondary school, ages 11 to 15",
      intro:
        "No reading list is imposed in French lower secondary schools: the curriculum sets themes and each teacher chooses the books. Here are public domain classics often read in class, in full and in French.",
    },
    "college-maroc": {
      country: "Morocco",
      title: "Collège: tales, plays and short stories",
      level: "The three years of lower secondary school",
      intro:
        "Moroccan lower secondary schools have no single reading list: French is mainly taught from textbooks. These public domain texts match the genres covered (plays, short stories) and prepare pupils for the lycée.",
    },
    "maroc-tronc-commun": {
      country: "Morocco",
      title: "Tronc commun",
      level: "First year of upper secondary school",
      intro:
        "The French works read in the first year: nineteenth-century short stories, realist or fantastic, and a comedy by Molière. These short texts are ideal for learning to summarise, follow a plot and comment on a passage.",
    },
    "maroc-1-bac": {
      country: "Morocco",
      title: "First year of the baccalauréat",
      level: "Upper secondary school, regional French exam",
      intro:
        "Three complete works are set for the regional exam. Only one is in the public domain and available here in full: Victor Hugo's plea against the death penalty.",
    },
    "maroc-2-bac": {
      country: "Morocco",
      title: "Second year of the baccalauréat",
      level: "Upper secondary school",
      intro:
        "In the second year of the baccalauréat, students read a philosophical tale of the Enlightenment and a great realist novel, alongside a contemporary Moroccan story.",
    },
    "universite-maroc": {
      country: "Morocco",
      title: "University: French studies",
      level: "Bachelor's degree, faculties of arts",
      intro:
        "There is no national list at university: each lecturer chooses the works. As a guide, here are great nineteenth-century novels often mentioned for the degree, to read here in full.",
    },
    "gcse-english-literature": {
      country: "United Kingdom",
      title: "GCSE English Literature",
      level: "Ages 14 to 16, AQA list of 19th-century novels",
      intro:
        "For AQA GCSE, each student studies one nineteenth-century novel from a list of seven. All seven are in the public domain.",
    },
    "a-level-french": {
      country: "United Kingdom",
      title: "A-level French: French literature",
      level: "Ages 16 to 18, students learning French",
      intro:
        "Students read French works in French: two texts, or one text and one film, from their exam board's list (AQA or Edexcel). Here are the public domain texts, each with a study guide in French, and some works that are still in copyright.",
      sourceLabel: "A-level French set works, AQA",
    },
    "leaving-cert-irlande": {
      country: "Ireland",
      title: "Leaving Certificate English 2027",
      level: "Final year of secondary school",
      intro:
        "Each student studies one text on its own, then three others in comparison. Here are the texts from the 2027 list that you can read here in full.",
      sourceLabel: "Prescribed Material for the Leaving Certificate English Examination 2027",
    },
    "portugal-10-ano": {
      country: "Portugal",
      title: "Português: 10.º ano",
      level: "First year of upper secondary school",
      intro:
        "The literature list for the tenth year includes the epic poem by Camões, available here in Portuguese.",
      sourceLabel: "Aprendizagens Essenciais, Português 10.º ano (DGE, March 2026, in Portuguese)",
    },
    "portugal-11-ano": {
      country: "Portugal",
      title: "Português: 11.º ano",
      level: "Second year of upper secondary school",
      intro: "Nineteenth-century drama, novels and poetry. For some authors, the class chooses one work out of three.",
      sourceLabel: "Aprendizagens Essenciais, Português 11.º ano (DGE, March 2026, in Portuguese)",
    },
    "abitur-allemagne": {
      country: "Germany",
      title: "Abitur Deutsch 2026 to 2028",
      level: "Upper secondary school, set texts shared by several states",
      intro:
        "For the Abitur from 2026 to 2028, the shared set texts are a play by Kleist and a novel by Jenny Erpenbeck. The play is in the public domain and available here in German. This edition does not include the variant of the twelfth “Auftritt”, which the exam also requires: use your school edition for it.",
      sourceLabel: "letter from the Bavarian ministry on the shared set texts (in German)",
    },
    "italie-licei": {
      country: "Italy",
      title: "Liceo: lettere italiane",
      level: "Upper secondary school",
      intro:
        "The national guidelines for the licei ask students to read Manzoni's I promessi sposi in the first two years and Dante's Commedia in the last three. Both works are here in Italian.",
      sourceLabel: "Indicazioni nazionali, D.M. 211 of 2010 (in Italian)",
    },
    "espagne-pau-catalogne-2027": {
      country: "Spain",
      title: "PAU 2027, Spanish literature (Catalonia)",
      level: "End of the Bachillerato, university entrance exam",
      intro:
        "Catalonia publishes the set texts for its Spanish literature paper every year. In 2027, Fuenteovejuna and Romancero gitano replace La vida es sueño and Luces de bohemia. Five of the six texts have a study guide here, in Spanish.",
      sourceLabel: "PAU 2027 reading list, Generalitat de Catalunya (PDF, in Catalan)",
    },
    "espagne-pau-baleares-2027": {
      country: "Spain",
      title: "PAU 2027, Spanish language and literature II (Balearic Islands)",
      level: "End of the Bachillerato, university entrance exam",
      intro:
        "The University of the Balearic Islands suggests texts for the common Spanish paper. The list also includes poems by Machado, Salinas, Lorca, Cernuda, Figuera and González.",
      sourceLabel: "suggested texts for PAU 2027, Universitat de les Illes Balears (PDF, in Spanish)",
    },
    "espagne-pau-pays-basque-2027": {
      country: "Spain",
      title: "PAU 2027, Spanish language and literature II (Basque Country)",
      level: "End of the Bachillerato, university entrance exam",
      intro:
        "Three texts are compulsory in the Basque Country: a novel, a play and a selection of poems. In the exam, the questions are about two of the three.",
      sourceLabel: "PAU 2027 exam presentation, University of the Basque Country (PDF, in Spanish)",
    },
    "espagne-pau-canaries-2027": {
      country: "Spain",
      title: "PAU 2027, Spanish language and literature II (Canary Islands)",
      level: "End of the Bachillerato, university entrance exam",
      intro:
        "The official Canary Islands anthology offers several titles for each genre and period. These are the best known. Your school will tell you which ones you study.",
      sourceLabel: "Antología literaria PAU 2027, Gobierno de Canarias (PDF, in Spanish)",
    },
    "espagne-bachibac-2027": {
      country: "Spain",
      title: "Bachibac 2027 and 2028: French literature",
      level: "End of the Bachillerato, joint Spanish and French diploma",
      intro:
        "Bachibac students study French literature in French. For 2027 and 2028 the Spanish state has set the theme of identity and two recent novels. Both are still in copyright, so we cannot offer them here.",
      sourceLabel: "resolution of 17 July 2026, Boletín Oficial del Estado (PDF, in Spanish)",
    },
    "malte-am-italien-2027": {
      country: "Malta",
      title: "MATSEC Advanced, Italian 2027",
      level: "End of secondary school",
      intro:
        "The Advanced level Italian exam covers an anthology of extracts from Dante to Pirandello. Three of the works are here in full: the syllabus lists the cantos, poems and passages to prepare.",
      sourceLabel: "AM Italian 2027 syllabus, University of Malta (PDF, in English and Italian)",
    },
    "australie-vce-2027": {
      country: "Australia",
      title: "VCE 2027, English and Literature (Victoria)",
      level: "Year 12",
      intro:
        "These are text lists for the state of Victoria, from which schools choose. The other Australian states have their own lists. Here are the public domain texts available on this site; the recent texts are still in copyright and are not shown.",
      sourceLabel: "VCE Literature Text List 2027, VCAA (Word document)",
    },
    "afrique-ouest-wassce-2030": {
      country: "West Africa",
      title: "WASSCE 2026 to 2030, Literature-in-English",
      level: "Nigeria, Ghana, Sierra Leone, The Gambia and Liberia",
      intro:
        "A single list, set by the West African Examinations Council (WAEC), applies to these five countries. The Shakespeare play is in the public domain; most of the other texts are still in copyright.",
      sourceLabel: "official WAEC list 2026-2030 (PDF)",
    },
    "ecosse-english-2026": {
      country: "United Kingdom",
      title: "Scotland: National 5 and Higher English",
      level: "End of secondary school, Scottish texts",
      intro:
        "Scotland has its own list of Scottish texts, renewed for exams from 2026. Stevenson's novel is on it at both levels.",
      sourceLabel: "Scottish texts for National 5 and Higher English (PDF)",
    },
    "etats-unis-ap-literature": {
      country: "United States",
      title: "AP English Literature",
      level: "End of high school",
      intro:
        "This is a suggested selection: there is no national reading list in the United States, and the AP exam leaves the choice of works open. Here are public domain classics often suggested in its questions. Follow your teacher's list first.",
      sourceLabel: "AP Literature Reading List, PrepScholar (test preparation site, not official)",
    },
    "canada-cegep-quebec": {
      country: "Canada",
      title: "Cégep in Quebec: French and literature",
      level: "After secondary school, core French courses",
      intro:
        "This is a suggested selection: in cégeps, each teacher chooses the works for the course. Here are French classics and a novel from Quebec, all in the public domain and in French. Check your course outline.",
    },
    "bresil-fuvest": {
      country: "Brazil",
      title: "Fuvest: required reading",
      level: "Entrance exam for the University of São Paulo",
      intro:
        "Fuvest announces its required reading several years ahead. Two public domain novels by Machado de Assis are on the lists and can be read here in Portuguese. The recent works on these lists are still in copyright and are not shown.",
      sourceLabel: "announcement of the lists, Jornal da USP (in Portuguese)",
    },
    "pologne-matura": {
      country: "Poland",
      title: "Matura, język polski: foreign works",
      level: "End of upper secondary school",
      intro:
        "The required reading for the matura is mostly Polish, and we do not have those books yet. Here are the foreign works on the list that are available on this site, in French or English. Polish students study them in translation.",
      sourceLabel: "official exam guide, CKE (PDF, in Polish)",
    },
    "suisse-maturite-professionnelle": {
      country: "Switzerland",
      title: "Vocational baccalaureate: federal French exam",
      level: "Federal vocational baccalaureate exam (EFMP)",
      intro:
        "The official list has dozens of works, and each candidate chooses from it. Here are the ones you can revise on this site, plus a 20th-century play still under copyright. Follow the link for the full list and the rules.",
      sourceLabel: "official list of literary works for the EFMP, SERI (PDF, in French)",
    },
    "senegal-terminale": {
      country: "Senegal",
      title: "French in the final year",
      level: "Final year of secondary school, L and S tracks",
      intro:
        "For each genre, the class studies one French and one African work, chosen from the list. The French works in the public domain have a study path here. The African works are still under copyright: read them in your own edition.",
      sourceLabel: "final-year French syllabus, Office du bac (PDF, in French)",
    },
    "cambridge-o-level-2027": {
      country: "International",
      title: "Cambridge O Level: Literature in English (2010)",
      level: "2027 exam, around age 16",
      intro:
        "This qualification is taken in many countries. Each school chooses its texts from the list. Here are the three public-domain classics on the 2027 list, with some works still under copyright.",
      sourceLabel: "2027 syllabus, Cambridge International (PDF)",
    },
    "cambridge-a-level-2027": {
      country: "International",
      title: "Cambridge International AS & A Level: Literature in English (9695)",
      level: "2027 and 2028 exams, end of secondary school",
      intro:
        "Each school chooses its texts from the official list, which also includes Shakespeare, Chaucer, George Eliot and Thomas Hardy. We start with Mansfield Park, one of the pre-1900 set texts.",
      sourceLabel: "2027-2028 syllabus, Cambridge International (PDF)",
    },
  },
  pt: {
    "bac-france-2027": {
      country: "França",
      title: "Bac de français 2027",
      level: "Penúltimo ano do liceu, vias geral e tecnológica",
      intro:
        "Doze obras fazem parte do programa do exame antecipado de francês, em quatro áreas de estudo. Os percursos destes livros estão em francês, como o exame.",
    },
    "college-france": {
      country: "França",
      title: "Collège: clássicos muito estudados",
      level: "Dos 11 aos 15 anos",
      intro:
        "No collège francês não há uma lista obrigatória: o programa define temas e cada professor escolhe os livros. Aqui estão clássicos em domínio público muitas vezes lidos nas aulas, completos e em francês.",
    },
    "college-maroc": {
      country: "Marrocos",
      title: "Collège: contos, teatro e novelas",
      level: "Os três anos do collège",
      intro:
        "No collège marroquino não há uma lista única de livros: o francês estuda-se sobretudo com manuais. Estes textos em domínio público correspondem aos géneros abordados (teatro, conto) e preparam para o liceu.",
    },
    "maroc-tronc-commun": {
      country: "Marrocos",
      title: "Tronc commun",
      level: "Primeiro ano do liceu marroquino",
      intro:
        "As obras de francês lidas no primeiro ano: contos do século XIX, realistas ou fantásticos, e uma comédia de Molière. São textos curtos, ideais para aprender a resumir, a seguir o enredo e a comentar uma passagem.",
    },
    "maroc-1-bac": {
      country: "Marrocos",
      title: "1.º ano do baccalauréat",
      level: "Liceu marroquino, exame regional de francês",
      intro:
        "Três obras completas fazem parte do exame regional. Só uma está em domínio público e disponível aqui por inteiro: o texto de Victor Hugo contra a pena de morte.",
    },
    "maroc-2-bac": {
      country: "Marrocos",
      title: "2.º ano do baccalauréat",
      level: "Liceu marroquino",
      intro:
        "No segundo ano do baccalauréat, os alunos leem um conto filosófico do Iluminismo e um grande romance realista, ao lado de uma narrativa marroquina contemporânea.",
    },
    "universite-maroc": {
      country: "Marrocos",
      title: "Universidade: estudos franceses",
      level: "Licenciatura, faculdades de letras",
      intro:
        "Na universidade não há uma lista nacional: cada professor escolhe as obras. A título indicativo, aqui estão grandes romances do século XIX muitas vezes referidos na licenciatura, para ler por inteiro.",
    },
    "gcse-english-literature": {
      country: "Reino Unido",
      title: "GCSE English Literature",
      level: "Dos 14 aos 16 anos, lista AQA de romances do século XIX",
      intro:
        "No GCSE da AQA, cada aluno estuda um romance do século XIX escolhido numa lista de sete. Todos estão em domínio público. Os percursos estão em inglês, como o exame.",
    },
    "a-level-french": {
      country: "Reino Unido",
      title: "A-level French: literatura francesa",
      level: "Dos 16 aos 18 anos, alunos que aprendem francês",
      intro:
        "Estes alunos leem obras francesas em francês: dois textos, ou um texto e um filme, escolhidos na lista do seu exame (AQA ou Edexcel). Aqui estão os textos em domínio público, com um percurso em francês, e algumas obras ainda protegidas.",
      sourceLabel: "lista de obras do A-level French, AQA",
    },
    "leaving-cert-irlande": {
      country: "Irlanda",
      title: "Leaving Certificate English 2027",
      level: "Último ano do ensino secundário irlandês",
      intro:
        "Cada aluno estuda uma obra sozinha e depois compara outras três. Aqui estão os textos da lista de 2027 disponíveis em inglês e por inteiro.",
      sourceLabel: "Prescribed Material for the Leaving Certificate English Examination 2027 (em inglês)",
    },
    "portugal-10-ano": {
      country: "Portugal",
      title: "Português: 10.º ano",
      level: "Primeiro ano do ensino secundário",
      intro: "A lista de educação literária do 10.º ano inclui a epopeia de Camões, disponível aqui.",
      sourceLabel: "Aprendizagens Essenciais, Português 10.º ano (DGE, março de 2026)",
    },
    "portugal-11-ano": {
      country: "Portugal",
      title: "Português: 11.º ano",
      level: "Segundo ano do ensino secundário",
      intro: "Teatro, romance e poesia do século XIX. Para alguns autores, a turma escolhe uma obra entre três.",
      sourceLabel: "Aprendizagens Essenciais, Português 11.º ano (DGE, março de 2026)",
    },
    "abitur-allemagne": {
      country: "Alemanha",
      title: "Abitur Deutsch 2026 a 2028",
      level: "Ensino secundário alemão, leituras comuns a vários estados",
      intro:
        "Para o Abitur de 2026 a 2028, as leituras comuns são uma peça de Kleist e um romance de Jenny Erpenbeck. A peça está em domínio público e disponível aqui em alemão. Esta edição não contém a variante do décimo segundo «Auftritt», que o exame também pede: consulte-a na sua edição escolar.",
      sourceLabel: "carta do ministério da Baviera sobre as leituras comuns (em alemão)",
    },
    "italie-licei": {
      country: "Itália",
      title: "Liceo: lettere italiane",
      level: "Ensino secundário italiano",
      intro:
        "As «Indicazioni nazionali» dos licei pedem a leitura de I promessi sposi, de Manzoni, nos dois primeiros anos, e da Commedia, de Dante, nos três últimos. As duas obras estão aqui em italiano.",
      sourceLabel: "Indicazioni nazionali, D.M. 211 de 2010 (em italiano)",
    },
    "espagne-pau-catalogne-2027": {
      country: "Espanha",
      title: "PAU 2027, literatura castelhana (Catalunha)",
      level: "Fim do Bachillerato, exame de acesso à universidade",
      intro:
        "A Catalunha publica todos os anos as leituras da prova de literatura castelhana. Em 2027, Fuenteovejuna e o Romancero gitano substituem La vida es sueño e Luces de bohemia. Cinco das seis leituras têm aqui o seu percurso, em espanhol.",
      sourceLabel: "lista das leituras PAU 2027, Generalitat de Catalunya (PDF, em catalão)",
    },
    "espagne-pau-baleares-2027": {
      country: "Espanha",
      title: "PAU 2027, língua castelhana e literatura II (Baleares)",
      level: "Fim do Bachillerato, exame de acesso à universidade",
      intro:
        "A Universidade das Ilhas Baleares propõe leituras para a prova comum de castelhano. A lista inclui também poemas de Machado, Salinas, Lorca, Cernuda, Figuera e González.",
      sourceLabel: "leituras propostas PAU 2027, Universitat de les Illes Balears (PDF, em espanhol)",
    },
    "espagne-pau-pays-basque-2027": {
      country: "Espanha",
      title: "PAU 2027, língua castelhana e literatura II (País Basco)",
      level: "Fim do Bachillerato, exame de acesso à universidade",
      intro:
        "No País Basco há três leituras obrigatórias: um romance, uma peça e uma seleção de poemas. No exame, as perguntas incidem sobre duas das três obras.",
      sourceLabel: "apresentação da prova PAU 2027, Universidade do País Basco (PDF, em espanhol)",
    },
    "espagne-pau-canaries-2027": {
      country: "Espanha",
      title: "PAU 2027, língua castelhana e literatura II (Canárias)",
      level: "Fim do Bachillerato, exame de acesso à universidade",
      intro:
        "A antologia oficial das Canárias propõe vários títulos para cada género e cada período. Estes são os mais conhecidos. A tua escola dirá quais vais estudar.",
      sourceLabel: "Antología literaria PAU 2027, Gobierno de Canarias (PDF, em espanhol)",
    },
    "espagne-bachibac-2027": {
      country: "Espanha",
      title: "Bachibac 2027 e 2028: literatura francesa",
      level: "Fim do Bachillerato, duplo diploma espanhol e francês",
      intro:
        "Os alunos do Bachibac estudam literatura francesa em francês. Para 2027 e 2028, o Estado espanhol fixou o tema da identidade e dois romances recentes, ainda protegidos, que não podemos disponibilizar aqui.",
      sourceLabel: "resolução de 17 de julho de 2026, Boletín Oficial del Estado (PDF, em espanhol)",
    },
    "malte-am-italien-2027": {
      country: "Malta",
      title: "MATSEC Advanced, italiano 2027",
      level: "Fim do ensino secundário",
      intro:
        "O exame de italiano de nível avançado incide sobre uma antologia de excertos, de Dante a Pirandello. Três das obras estão aqui por inteiro: o programa indica os cantos, os poemas e as passagens a preparar.",
      sourceLabel: "programa AM Italian 2027, Universidade de Malta (PDF, em inglês e italiano)",
    },
    "australie-vce-2027": {
      country: "Austrália",
      title: "VCE 2027, English e Literature (Victoria)",
      level: "12.º ano",
      intro:
        "Listas de textos do estado de Victoria, das quais as escolas escolhem uma parte. Os outros estados australianos têm as suas próprias listas. Aqui estão os textos em domínio público disponíveis no site, em inglês; os textos recentes estão protegidos e não aparecem.",
      sourceLabel: "VCE Literature Text List 2027, VCAA (documento Word, em inglês)",
    },
    "afrique-ouest-wassce-2030": {
      country: "África Ocidental",
      title: "WASSCE 2026 a 2030, Literature-in-English",
      level: "Nigéria, Gana, Serra Leoa, Gâmbia e Libéria",
      intro:
        "Uma única lista, definida pelo conselho de exames da África Ocidental (WAEC), vale para estes cinco países. A peça de Shakespeare está em domínio público; a maioria dos outros textos está protegida.",
      sourceLabel: "lista oficial WAEC 2026-2030 (PDF, em inglês)",
    },
    "ecosse-english-2026": {
      country: "Reino Unido",
      title: "Escócia: National 5 e Higher English",
      level: "Fim do ensino secundário, textos escoceses",
      intro:
        "A Escócia tem a sua própria lista de textos escoceses, renovada para os exames a partir de 2026. O romance de Stevenson consta dos dois níveis.",
      sourceLabel: "Scottish texts for National 5 and Higher English (PDF, em inglês)",
    },
    "etats-unis-ap-literature": {
      country: "Estados Unidos",
      title: "AP English Literature",
      level: "Fim do ensino secundário americano (high school)",
      intro:
        "Seleção indicativa: não existe uma lista nacional nos Estados Unidos e o exame AP deixa livre a escolha das obras. Aqui estão clássicos em domínio público muitas vezes sugeridos nas suas perguntas, em inglês. Siga primeiro a lista do seu professor.",
      sourceLabel: "AP Literature Reading List, PrepScholar (site de preparação, não oficial, em inglês)",
    },
    "canada-cegep-quebec": {
      country: "Canadá",
      title: "Cégep no Quebeque: francês e literatura",
      level: "Depois do secundário, disciplinas comuns de francês",
      intro:
        "Seleção indicativa: no cégep, cada professor escolhe as obras das suas aulas. Aqui estão clássicos franceses e um romance do Quebeque, em domínio público e em francês. Confirme o programa da sua disciplina.",
    },
    "bresil-fuvest": {
      country: "Brasil",
      title: "Fuvest: leituras obrigatórias",
      level: "Vestibular da Universidade de São Paulo",
      intro:
        "A Fuvest anuncia as leituras obrigatórias com vários anos de antecedência. Dois romances de Machado de Assis, em domínio público, constam das listas e podem ser lidos aqui. As obras recentes dessas listas estão protegidas e não aparecem.",
      sourceLabel: "anúncio das listas, Jornal da USP",
    },
    "pologne-matura": {
      country: "Polónia",
      title: "Matura, język polski: obras estrangeiras",
      level: "Fim do ensino secundário polaco",
      intro:
        "As leituras obrigatórias da matura são sobretudo obras polacas, que ainda não temos. Aqui estão as obras estrangeiras da lista disponíveis no site, em francês ou em inglês. Os alunos polacos estudam-nas em tradução.",
      sourceLabel: "guia oficial do exame, CKE (PDF, em polaco)",
    },
    "suisse-maturite-professionnelle": {
      country: "Suíça",
      title: "Maturidade profissional: exame federal de francês",
      level: "Exame federal de maturidade profissional (EFMP)",
      intro:
        "A lista oficial tem dezenas de obras e cada candidato escolhe as suas. Aqui estão as que pode rever neste site e uma peça do século XX ainda protegida. Para a lista completa e as regras, siga a ligação.",
      sourceLabel: "lista oficial das obras literárias da EFMP, SEFRI (PDF, em francês)",
    },
    "senegal-terminale": {
      country: "Senegal",
      title: "Francês no último ano",
      level: "Último ano do ensino secundário, séries L e S",
      intro:
        "Para cada género, a turma estuda uma obra francesa e uma obra africana, à escolha na lista. As obras francesas em domínio público têm aqui o seu percurso. As obras africanas ainda estão protegidas: leia-as na sua edição.",
      sourceLabel: "programa de francês do último ano, Office du bac (PDF, em francês)",
    },
    "cambridge-o-level-2027": {
      country: "Internacional",
      title: "Cambridge O Level: Literature in English (2010)",
      level: "Exame de 2027, por volta dos 16 anos",
      intro:
        "Este diploma prepara-se em muitos países. Cada escola escolhe os textos na lista. Aqui estão os três clássicos em domínio público da lista de 2027 e algumas obras ainda protegidas.",
      sourceLabel: "programa de 2027, Cambridge International (PDF, em inglês)",
    },
    "cambridge-a-level-2027": {
      country: "Internacional",
      title: "Cambridge International AS & A Level: Literature in English (9695)",
      level: "Exames de 2027 e 2028, fim do ensino secundário",
      intro:
        "Cada escola escolhe os textos na lista oficial, que inclui também Shakespeare, Chaucer, George Eliot e Thomas Hardy. Começamos por Mansfield Park, uma das obras anteriores a 1900.",
      sourceLabel: "programa de 2027-2028, Cambridge International (PDF, em inglês)",
    },
  },
  es: TEXTS_ES,
  it: TEXTS_IT,
  de: TEXTS_DE,
  nl: NL.texts,
  ar: AR.texts,
  ru: RU.texts,
  tr: TR.texts,
  zh: ZH.texts,
  ja: JA.texts,
};

/** Notes affichées sous les titres : [anglais, portugais]. */
const NOTES: Record<string, [string, string]> = {
  Roman: ["Novel", "Romance"],
  "Court roman": ["Short novel", "Romance curto"],
  "Roman réaliste": ["Realist novel", "Romance realista"],
  "Roman naturaliste": ["Naturalist novel", "Romance naturalista"],
  "Roman du Québec": ["Novel from Quebec", "Romance do Quebeque"],
  "Roman, au choix": ["Novel, one of several options", "Romance, à escolha"],
  "Roman à thèse contre la peine de mort": ["A novel against the death penalty", "Romance contra a pena de morte"],
  "Roman : étudié en édition bilingue": ["Romance, studied in a bilingual edition", "Romance, estudado em edição bilingue"],
  "Roman, voie générale : dévoiler les rouages de la société": [
    "Novel, general track: showing how society works",
    "Romance, via geral: revelar os mecanismos da sociedade",
  ],
  "Roman, voie technologique : anatomie des passions": [
    "Novel, technological track: anatomy of the passions",
    "Romance, via tecnológica: anatomia das paixões",
  ],
  Théâtre: ["Play", "Teatro"],
  "Théâtre : la farce": ["Play: farce", "Teatro: a farsa"],
  "Théâtre : la comédie": ["Play: comedy", "Teatro: a comédia"],
  "Théâtre : mensonge et comédie": ["Play: lies and comedy", "Teatro: mentira e comédia"],
  "Théâtre : les jeux du cœur et de la parole": ["Play: games of love and words", "Teatro: os jogos do coração e da palavra"],
  "Théâtre, traduction de F. Storr": ["Play, translated by F. Storr", "Teatro, tradução de F. Storr"],
  "Théâtre, dans le tome 1 du Teatro selecto": ["Play, in volume 1 of Teatro selecto", "Teatro, no tomo 1 de Teatro selecto"],
  Comédie: ["Comedy", "Comédia"],
  "Comédie-ballet": ["Comedy with ballet", "Comédia-bailado"],
  "Drame, lecture intégrale": ["Drama, read in full", "Drama, leitura integral"],
  Poésie: ["Poetry", "Poesia"],
  "Poésie : émancipations créatrices": ["Poetry: creative freedom", "Poesia: emancipações criadoras"],
  "Poésie : quatre sonnets à choisir": ["Poetry: four sonnets of your choice", "Poesia: quatro sonetos à escolha"],
  "Épopée : les réflexions du poète": ["Epic: the poet's reflections", "Epopeia: as reflexões do poeta"],
  "Littérature d'idées : défendre et entretenir la liberté": [
    "Essay: defending freedom and keeping it alive",
    "Literatura de ideias: defender e manter a liberdade",
  ],
  "Littérature d'idées : le goût de la science": ["Essay: a taste for science", "Literatura de ideias: o gosto pela ciência"],
  "Littérature d'idées : la découverte d'un nouvel univers": [
    "Literature of ideas: discovering a new world",
    "Literatura de ideias: a descoberta de um novo universo",
  ],
  "Poésie : dix poèmes de la liste, sept dans notre parcours": [
    "Poetry: ten poems on the list, seven in our study path",
    "Poesia: dez poemas da lista, sete no nosso percurso",
  ],
  "Conte philosophique": ["Philosophical tale", "Conto filosófico"],
  "Récits et morales": ["Stories with a moral", "Histórias com moral"],
  "Récit et morale": ["Stories with a moral", "Histórias com moral"],
  "Récit contre l'injustice": ["A story against injustice", "Narrativa contra a injustiça"],
  "Nouvelle réaliste": ["Realist short story", "Conto realista"],
  "Nouvelle réaliste, dans les Contes de la Bécasse": [
    "Realist short story, in Contes de la Bécasse",
    "Conto realista, em Contes de la Bécasse",
  ],
  "Nouvelle réaliste, dans le recueil Miss Harriet": [
    "Realist short story, in the collection Miss Harriet",
    "Conto realista, na coletânea Miss Harriet",
  ],
  "Nouvelle fantastique": ["Fantastic short story", "Conto fantástico"],
  "Nouvelle fantastique, dans Romans et contes": [
    "Fantastic short story, in Romans et contes",
    "Conto fantástico, em Romans et contes",
  ],
  "Étude seule ou comparée": ["Single or comparative study", "Estudo individual ou comparado"],
  "Étude comparée": ["Comparative study", "Estudo comparado"],
  English: ["English", "English"],
  Literature: ["Literature", "Literature"],
  "Literature, traduction de F. Storr": ["Literature, translated by F. Storr", "Literature, tradução de F. Storr"],
  "Literature, nouvelle du recueil The Wife": [
    "Literature, short story from The Wife",
    "Literature, conto da coletânea The Wife",
  ],
  "Chapitres choisis": ["Selected chapters", "Capítulos escolhidos"],
  "Poèmes choisis": ["Selected poems", "Poemas escolhidos"],
  "Extraits des chapitres I, VIII et XXI": ["Extracts from chapters I, VIII and XXI", "Excertos dos capítulos I, VIII e XXI"],
  "Chants I, III, V, XXVI et XXXIII, en partie": [
    "Parts of cantos I, III, V, XXVI and XXXIII",
    "Cantos I, III, V, XXVI e XXXIII, em parte",
  ],
  "L'infinito, A Silvia, Il sabato del villaggio": [
    "L'infinito, A Silvia, Il sabato del villaggio",
    "L'infinito, A Silvia, Il sabato del villaggio",
  ],
  "Annoncé pour la Fuvest 2029": ["Announced for Fuvest 2029", "Anunciado para a Fuvest 2029"],
  "Annoncé pour les listes suivantes, année à vérifier auprès de la Fuvest": [
    "Announced for later lists; check the year with Fuvest",
    "Anunciado para as listas seguintes; confirme o ano junto da Fuvest",
  ],
  "Niveau de base": ["Basic level", "Nível de base"],
  "AQA et Edexcel": ["AQA and Edexcel", "AQA e Edexcel"],
  "AQA et Edexcel, avec d'autres contes de guerre": ["AQA and Edexcel, with other war stories", "AQA e Edexcel, com outros contos de guerra"],
  "AQA": ["AQA", "AQA"],
  "Thème : l'identité": ["Theme: identity", "Tema: a identidade"],
  "Niveau de base, en anglais": ["Basic level", "Nível de base"],
  "Niveau de base, en anglais dans le recueil des pièces de Sophocle": [
    "Basic level, in the collected plays of Sophocles",
    "Nível de base, na coletânea das peças de Sófocles",
  ],
  "Niveau avancé, un roman européen au choix": [
    "Advanced level, one European novel of your choice",
    "Nível avançado, um romance europeu à escolha",
  ],
};

const NOTES_BY_LOCALE = {
  es: NOTES_ES,
  it: NOTES_IT,
  de: NOTES_DE,
  nl: NL.notes,
  ar: AR.notes,
  ru: RU.notes,
  tr: TR.notes,
  zh: ZH.notes,
  ja: JA.notes,
};

/** Point et virgule de la langue, pour les phrases assemblées dans les pages. */
export function punctuation(locale: ProgrammesLocale): { stop: string; comma: string } {
  if (locale === "zh" || locale === "ja") return { stop: "。", comma: locale === "zh" ? "，" : "、" };
  return { stop: ".", comma: locale === "ar" ? "، " : ", " };
}

/** Programmes dans la langue de la page, ceux des pays de cette langue d'abord. */
export function localizedProgrammes(locale: ProgrammesLocale): StudyProgramme[] {
  if (locale === "fr") return STUDY_PROGRAMMES;
  const rank = (id: string) => (FIRST[locale].includes(id) ? FIRST[locale].indexOf(id) : FIRST[locale].length);
  const noteText = (note: string) => (locale === "en" || locale === "pt" ? NOTES[note]?.[locale === "en" ? 0 : 1] : NOTES_BY_LOCALE[locale][note]) ?? note;
  return STUDY_PROGRAMMES.map((p) => {
    const text = TEXTS[locale][p.id];
    if (!text) return p; // oubli : texte français plutôt qu'une page cassée (voir check-programmes-i18n)
    const { sourceLabel, ...rest } = text;
    return {
      ...p,
      ...rest,
      source: p.source && { ...p.source, label: sourceLabel ?? p.source.label },
      works: p.works.map((w) => ({ ...w, note: w.note && noteText(w.note) })),
    };
  }).sort((a, b) => rank(a.id) - rank(b.id));
}

/** Textes encore sans traduction (contrôle avant publication : scripts/check-programmes-i18n.mjs). */
export function missingTranslations(): string[] {
  const missing: string[] = [];
  for (const p of STUDY_PROGRAMMES) {
    for (const l of PROGRAMMES_LOCALES) {
      if (l === "fr") continue;
      const text = TEXTS[l][p.id];
      if (!text) missing.push(`${l} : programme ${p.id}`);
      else if (p.source && !text.sourceLabel) missing.push(`${l} : source de ${p.id}`);
    }
    for (const w of p.works) if (w.note && !(NOTES[w.note] && Object.values(NOTES_BY_LOCALE).every((n) => n[w.note!]))) missing.push(`note « ${w.note} »`);
  }
  return missing;
}
