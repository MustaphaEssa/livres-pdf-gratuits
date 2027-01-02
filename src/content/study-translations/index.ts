// Parcours traduits : les explications et le quiz changent de langue, le texte du livre reste dans la sienne.
// Pour traduire un autre parcours : un fichier ici, puis une ligne dans TRANSLATIONS.
import type { StudyPath } from "../study-paths";
import { ANTOLOGIA_SIGLO_DE_ORO_I18N } from "./antologia-siglo-de-oro";
import { ANTOLOGIA_SIGLO_DE_ORO_AR } from "./antologia-siglo-de-oro-ar";

type StudyLocale = "fr" | NonNullable<StudyPath["lang"]>;
type Pair = [string, string];

/** Mêmes listes, dans le même ordre, que le parcours d'origine ; pages, réponses et citations n'y sont pas répétées. */
interface StudyTranslation
  extends Pick<StudyPath, "title" | "author" | "period" | "exam" | "theme" | "metaTitle" | "metaDescription" | "lead" | "unit"> {
  parts: { title: string; summary: string; points: string[] }[];
  /** Question, réponses proposées */
  quiz: [string, string[]][];
  /** Sens de la citation, thème, usage */
  quotes: [string, string, string][];
  oral: [string, Pair[]][];
  sheet: { story: string; people: Pair[]; themes: Pair[]; passages: string[] };
  analysis: {
    sections: { title: string; paragraphs: string[] }[];
    /** Titre, sens du passage, commentaire */
    passages: [string, string, string][];
    questions: { question: string; plan: string[] }[];
  };
}
export type StudyTranslations = Partial<Record<StudyLocale, StudyTranslation>>;

const TRANSLATIONS: Record<string, StudyTranslations> = {
  "antologia-poetica-siglo-de-oro": { ...ANTOLOGIA_SIGLO_DE_ORO_I18N, ar: ANTOLOGIA_SIGLO_DE_ORO_AR },
};

/** Langues où un parcours peut être lu, la sienne d'abord. */
export function studyLocales(slug: string, path: StudyPath): StudyLocale[] {
  const own = Object.hasOwn(TRANSLATIONS, slug) ? TRANSLATIONS[slug] : {};
  return [path.lang ?? "fr", ...(Object.keys(own) as StudyLocale[])];
}

/** Langue du parcours pour ce visiteur : la sienne si elle existe, sinon celle d'origine. */
export function studyLocale(slug: string, path: StudyPath, locale: string): StudyLocale {
  return studyLocales(slug, path).find((l) => l === locale) ?? path.lang ?? "fr";
}

/** Associe deux listes ; une traduction incomplète arrête la construction du site au lieu de s'afficher mal. */
function zip<A, B, C>(a: A[], b: B[], merge: (x: A, y: B) => C): C[] {
  if (a.length !== b.length) throw new Error(`Traduction incomplète : ${b.length} éléments au lieu de ${a.length}`);
  return a.map((x, i) => merge(x, b[i]));
}

export function translatedPath(slug: string, path: StudyPath, locale: string): StudyPath {
  const t = Object.hasOwn(TRANSLATIONS, slug) ? TRANSLATIONS[slug][locale as StudyLocale] : undefined;
  if (!t) return path;
  const { parts, quiz, quotes, oral, sheet, analysis, ...texts } = t;
  return {
    ...path,
    ...texts,
    lang: locale === "fr" ? undefined : (locale as StudyPath["lang"]),
    textLang: path.lang ?? "fr",
    isCollection: path.unit?.one === "Poema" || path.unit?.one === "Poème",
    parts: zip(path.parts, parts, (x, y) => ({ ...x, ...y })),
    quiz: zip(path.quiz, quiz, (x, [question, options]) => ({
      ...x,
      question,
      options: zip(x.options, options, (_, o) => o),
    })),
    quotes: zip(path.quotes, quotes, (x, [meaning, theme, use]) => ({ ...x, meaning, theme, use })),
    oral: zip(path.oral, oral, (x, [question, hints]) => ({
      question,
      hints: zip(x.hints, hints, (h, [label, text]) => ({ ...h, label, text })),
    })),
    sheet: {
      ...path.sheet,
      story: sheet.story,
      people: zip(path.sheet.people, sheet.people, (_, [name, text]) => ({ name, text })),
      themes: zip(path.sheet.themes, sheet.themes, (_, [name, text]) => ({ name, text })),
      passages: zip(path.sheet.passages, sheet.passages, (x, name) => ({ ...x, name })),
    },
    analysis: path.analysis && {
      sections: zip(path.analysis.sections, analysis.sections, (_, y) => y),
      passages: zip(path.analysis.passages, analysis.passages, (x, [title, meaning, comment]) => ({ ...x, title, meaning, comment })),
      questions: zip(path.analysis.questions, analysis.questions, (_, y) => y),
    },
  };
}
