// Textes de la section « Au programme » de l'accueil, dans les langues de la page /preparer.
// Les listes elles-mêmes viennent de study-programmes-i18n.ts.
import type { ProgrammesLocale } from "./study-programmes-i18n";
import { AR } from "./study-programmes-ar";
import { JA } from "./study-programmes-ja";
import { NL } from "./study-programmes-nl";
import { RU } from "./study-programmes-ru";
import { TR } from "./study-programmes-tr";
import { ZH } from "./study-programmes-zh";

export interface StudyHomeUi {
  eyebrow: string;
  title: string;
  lead: string;
  study: string;
  soon: string;
  read: string;
  report: string;
  reportLink: string;
  reportSubject: string;
  countries: string;
  levels: string;
  stages: { all: string; college: string; lycee: string; universite: string };
  source: string;
  unsourced: string;
  /** {shown}, {total}, {country} */
  live: string;
  /** {country} */
  more: string;
  /** {shown}, {total} */
  shown: string;
}

export const STUDY_HOME_UI: Record<ProgrammesLocale, StudyHomeUi> = {
  fr: {
    eyebrow: "Au programme",
    title: "Les livres de vos cours de littérature",
    lead: "Choisissez un pays : ouvrez l’œuvre, lisez-la en entier et, quand le parcours est prêt, révisez-la avec un quiz qui renvoie à la page du livre.",
    study: "Réviser",
    soon: "Parcours à venir",
    read: "Lire le livre",
    report: "Une erreur dans un programme ou une réclamation ?",
    reportLink: "Signalez-la",
    reportSubject: "Réclamation : section Au programme",
    countries: "Pays",
    levels: "Niveau",
    stages: { all: "Tous les niveaux", college: "Collège", lycee: "Lycée", universite: "Université" },
    source: "Source :",
    unsourced: "Sélection indicative : vérifiez la liste de votre établissement.",
    live: "{shown} œuvres affichées sur {total} pour {country}",
    more: "Voir tout le programme : {country}",
    shown: "{shown} œuvres sur {total}",
  },
  en: {
    eyebrow: "Set texts",
    title: "The books on your literature course",
    lead: "Choose a country, open the book and read it in full. When the study guide is ready, revise with a quiz that links each answer to its page.",
    study: "Revise",
    soon: "Study guide coming soon",
    read: "Read the book",
    report: "Is there a mistake in a list, or do you have a complaint?",
    reportLink: "Let us know",
    reportSubject: "Complaint: set texts section",
    countries: "Country",
    levels: "Level",
    stages: { all: "All levels", college: "Middle school", lycee: "Secondary school", universite: "University" },
    source: "Source:",
    unsourced: "Suggested selection: check the list given by your school.",
    live: "{shown} of {total} books shown for {country}",
    more: "See the full list: {country}",
    shown: "{shown} of {total} books",
  },
  pt: {
    eyebrow: "No programa",
    title: "Os livros das suas aulas de literatura",
    lead: "Escolha um país, abra a obra e leia-a por inteiro. Quando o percurso está pronto, estude com um quiz que remete para a página do livro.",
    study: "Estudar",
    soon: "Percurso em breve",
    read: "Ler o livro",
    report: "Há um erro numa lista ou quer fazer uma reclamação?",
    reportLink: "Avise-nos",
    reportSubject: "Reclamação: secção No programa",
    countries: "País",
    levels: "Nível",
    stages: { all: "Todos os níveis", college: "Ensino básico", lycee: "Ensino secundário", universite: "Universidade" },
    source: "Fonte:",
    unsourced: "Seleção indicativa: confirme a lista da sua escola.",
    live: "{shown} de {total} obras apresentadas para {country}",
    more: "Ver o programa completo: {country}",
    shown: "{shown} de {total} obras",
  },
  es: {
    eyebrow: "En el programa",
    title: "Los libros de tus clases de literatura",
    lead: "Elige un país, abre la obra y léela entera. Cuando el recorrido está listo, repasa con un test que remite a la página del libro.",
    study: "Estudiar",
    soon: "Recorrido próximamente",
    read: "Leer el libro",
    report: "¿Hay un error en una lista o tienes una reclamación?",
    reportLink: "Avísanos",
    reportSubject: "Reclamación: sección En el programa",
    countries: "País",
    levels: "Nivel",
    stages: { all: "Todos los niveles", college: "Secundaria", lycee: "Bachillerato", universite: "Universidad" },
    source: "Fuente:",
    unsourced: "Selección orientativa: confirma la lista de tu centro.",
    live: "{shown} de {total} obras mostradas para {country}",
    more: "Ver el programa completo: {country}",
    shown: "{shown} de {total} obras",
  },
  it: {
    eyebrow: "In programma",
    title: "I libri delle tue lezioni di letteratura",
    lead: "Scegli un paese, apri l’opera e leggila per intero. Quando il percorso è pronto, ripassa con un quiz che rimanda alla pagina del libro.",
    study: "Studiare",
    soon: "Percorso in arrivo",
    read: "Leggere il libro",
    report: "C’è un errore in una lista o vuoi fare un reclamo?",
    reportLink: "Segnalacelo",
    reportSubject: "Reclamo: sezione In programma",
    countries: "Paese",
    levels: "Livello",
    stages: { all: "Tutti i livelli", college: "Scuola media", lycee: "Scuola superiore", universite: "Università" },
    source: "Fonte:",
    unsourced: "Selezione indicativa: controlla la lista della tua scuola.",
    live: "{shown} opere su {total} mostrate per {country}",
    more: "Vedere tutto il programma: {country}",
    shown: "{shown} opere su {total}",
  },
  de: {
    eyebrow: "Lektürelisten",
    title: "Die Bücher für deinen Literaturunterricht",
    lead: "Wähle ein Land, öffne das Werk und lies es ganz. Wenn der Lernweg fertig ist, übst du mit einem Quiz, das auf die Seite im Buch verweist.",
    study: "Lernen",
    soon: "Lernweg folgt bald",
    read: "Buch lesen",
    report: "Ist eine Liste falsch oder hast du eine Beschwerde?",
    reportLink: "Schreib uns",
    reportSubject: "Beschwerde: Abschnitt Lektürelisten",
    countries: "Land",
    levels: "Stufe",
    stages: { all: "Alle Stufen", college: "Mittelstufe", lycee: "Oberstufe", universite: "Universität" },
    source: "Quelle:",
    unsourced: "Auswahl zur Orientierung: Prüfe die Liste deiner Schule.",
    live: "{shown} von {total} Werken für {country} angezeigt",
    more: "Ganze Liste ansehen: {country}",
    shown: "{shown} von {total} Werken",
  },
  nl: NL.home,
  ar: AR.home,
  ru: RU.home,
  tr: TR.home,
  zh: ZH.home,
  ja: JA.home,
};
