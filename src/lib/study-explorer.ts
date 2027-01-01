import { STUDY_PATHS } from "@/content/study-paths";
import { STUDY_PROGRAMMES, type StudyProgramme } from "@/content/study-programmes";
import { getBookBySlug } from "@/lib/books";

export interface ExplorerWork {
  country: string;
  stages: StudyProgramme["stage"][];
  title: string;
  author: string;
  /** Genre ou thème indiqué par le programme */
  note?: string;
  href: string;
  /** Parcours complet, sinon seule la lecture est proposée */
  ready: boolean;
  book: { slug: string; title: string; author: string; coverImage: string | null; language: string };
}

/** Les œuvres des programmes qu'on peut ouvrir sur le site, une seule fois par pays. */
export async function getExplorerWorks(): Promise<ExplorerWork[]> {
  const found = new Map<string, Omit<ExplorerWork, "book"> & { bookSlug: string }>();
  for (const programme of STUDY_PROGRAMMES) {
    for (const work of programme.works) {
      const path = work.path ? STUDY_PATHS[work.path] : undefined;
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
        href: path ? `${path.lang ? `/${path.lang}` : ""}/preparer/${work.path}` : `/livre/${bookSlug}`,
      });
    }
  }
  const works = await Promise.all(
    [...found.values()].map(async ({ bookSlug, ...work }) => {
      const book = await getBookBySlug(bookSlug);
      if (!book?.pdfUrl) return null;
      const { slug, coverImage, language } = book;
      // Titre et auteur de l'œuvre : le livre peut être un recueil
      return { ...work, book: { slug, title: work.title, author: work.author, coverImage, language } };
    })
  );
  // Les parcours complets d'abord
  return works.filter((w) => w !== null).sort((a, b) => Number(b.ready) - Number(a.ready));
}
