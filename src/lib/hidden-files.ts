import prisma from "@/lib/db";

/**
 * Fichiers (/uploads/books/…) des livres dépubliés : dépublier retire la fiche, le PDF et
 * l'EPUB ne doivent plus être servis non plus (droits d'auteur). Rien n'est supprimé : le
 * fichier revient dès que le livre est republié.
 *
 * Liste gardée 1 minute : le lecteur PDF demande un fichier en de nombreux morceaux.
 */
const TTL = 60_000;
let cache: { at: number; files: Promise<Set<string>> } | null = null;

async function load(): Promise<Set<string>> {
  const books = await prisma.book.findMany({
    where: { isPublished: false },
    select: { pdfUrl: true, epubUrl: true },
  });
  return new Set(books.flatMap((b) => [b.pdfUrl, b.epubUrl]).filter((u): u is string => !!u?.startsWith("/uploads/")));
}

/** Base injoignable : l'erreur remonte, le fichier n'est pas servi sans contrôle. */
export async function isHiddenFile(url: string): Promise<boolean> {
  if (!cache || Date.now() - cache.at > TTL) {
    const entry = { at: Date.now(), files: load() };
    cache = entry;
    entry.files.catch(() => {
      if (cache === entry) cache = null; // nouvel essai à la requête suivante
    });
  }
  return (await cache.files).has(url);
}
