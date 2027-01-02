import { STUDY_PATHS } from "@/content/study-paths";
import { studyLocale } from "@/content/study-translations";
import type { StudyProgramme } from "@/content/study-programmes";
import { IN_LANGUAGE, localizedProgrammes, type ProgrammesLocale } from "@/content/study-programmes-i18n";
import { localizePath } from "@/i18n/config";
import { getBookBySlug } from "@/lib/books";

export interface ExplorerWork {
  country: string;
  stages: StudyProgramme["stage"][];
  title: string;
  author: string;
  /** Genre ou thème indiqué par le programme */
  note?: string;
  /** Langue du parcours ou du livre, si elle diffère de celle de la page */
  inLanguage?: string;
  href: string;
  /** Parcours complet, sinon seule la lecture est proposée */
  ready: boolean;
  book: { slug: string; title: string; author: string; coverImage: string | null; language: string };
}

/** Les œuvres des programmes qu'on peut ouvrir sur le site, une seule fois par pays. */
export async function getExplorerWorks(locale: ProgrammesLocale): Promise<ExplorerWork[]> {
  const found = new Map<string, Omit<ExplorerWork, "book" | "inLanguage"> & { bookSlug: string; lang?: string }>();
  for (const programme of localizedProgrammes(locale)) {
    for (const work of programme.works) {
      const path = work.path ? STUDY_PATHS[work.path] : undefined;
      const pathLang = path && studyLocale(work.path!, path, locale);
      const bookSlug = path?.bookSlug ?? work.bookSlug;
      if (!bookSlug || work.protectedWork) continue;
      const key = `${programme.country}|${work.title}`;
      const known = found.get(key);
      if (known) {
        if (!known.stages.includes(programme.stage)) known.stages.push(programme.stage);
        continue;
      }
      found.set(key, {
        country: programme.country,
        stages: [programme.stage],
        title: work.title,
        author: work.author,
        note: work.note,
        bookSlug,
        ready: Boolean(path),
        lang: pathLang,
        href: localizePath(pathLang ?? locale, path ? `/preparer/${work.path}` : `/livre/${bookSlug}`),
      });
    }
  }
  const works = await Promise.all(
    [...found.values()].map(async ({ bookSlug, lang, ...work }) => {
      const book = await getBookBySlug(bookSlug);
      if (!book?.pdfUrl) return null;
      const { slug, coverImage, language } = book;
      // Titre et auteur de l'œuvre : le livre peut être un recueil
      const inLanguage = locale === "fr" ? undefined : IN_LANGUAGE[locale][lang ?? language];
      return { ...work, inLanguage, book: { slug, title: work.title, author: work.author, coverImage, language } };
    })
  );
  // Les parcours complets d'abord
  return works.filter((w) => w !== null).sort((a, b) => Number(b.ready) - Number(a.ready));
}
