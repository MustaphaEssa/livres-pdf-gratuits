import { STUDY_PATHS } from "@/content/study-paths";
import { getBookBySlug } from "@/lib/books";

/** Parcours dont le livre est publié avec son PDF, pour la section de l'accueil. */
export async function getStudyPathCards(lang: string) {
  const cards = await Promise.all(
    Object.entries(STUDY_PATHS).filter(([, p]) => (p.lang ?? "fr") === lang).map(async ([slug, path]) => {
      const book = await getBookBySlug(path.bookSlug);
      if (!book?.pdfUrl) return null;
      const { coverImage, language } = book;
      return {
        slug,
        title: path.title,
        author: path.author,
        // Titre et auteur du parcours : la couverture de repli ne doit pas afficher « tome III »
        book: { slug: book.slug, title: path.title, author: path.author, coverImage, language },
      };
    })
  );
  return cards.filter((c) => c !== null);
}
