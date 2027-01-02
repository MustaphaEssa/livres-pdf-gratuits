import prisma from "@/lib/db";

/**
 * Fichiers (/uploads/books/…) des livres.
 *
 * - Livre dépublié : dépublier retire la fiche, le PDF et l'EPUB ne doivent plus être servis non
 *   plus (droits d'auteur). Rien n'est supprimé : le fichier revient dès que le livre est republié.
 * - Fiche d'un fichier (canonical) : le nom du fichier n'est pas toujours le slug du livre.
 *
 * Liste gardée 1 minute : le lecteur PDF demande un fichier en de nombreux morceaux.
 */
const TTL = 60_000;
type Files = { hidden: Set<string>; slugByUrl: Map<string, string>; slugs: Set<string> };
let cache: { at: number; files: Promise<Files> } | null = null;

async function load(): Promise<Files> {
  const books = await prisma.book.findMany({
    select: { slug: true, pdfUrl: true, epubUrl: true, isPublished: true },
  });
  const files: Files = { hidden: new Set(), slugByUrl: new Map(), slugs: new Set() };
  for (const b of books) {
    if (b.isPublished) files.slugs.add(b.slug);
    for (const url of [b.pdfUrl, b.epubUrl]) {
      if (!url?.startsWith("/uploads/")) continue;
      if (b.isPublished) files.slugByUrl.set(url, b.slug);
      else files.hidden.add(url);
    }
  }
  return files;
}

function files(): Promise<Files> {
  if (!cache || Date.now() - cache.at > TTL) {
    const entry = { at: Date.now(), files: load() };
    cache = entry;
    entry.files.catch(() => {
      if (cache === entry) cache = null; // nouvel essai à la requête suivante
    });
  }
  return cache.files;
}

/** Base injoignable : l'erreur remonte, le fichier n'est pas servi sans contrôle. */
export async function isHiddenFile(url: string): Promise<boolean> {
  return (await files()).hidden.has(url);
}

/** Slug de la fiche publiée d'un fichier : celle qui le propose, sinon celle qui porte son nom. */
export async function bookSlugOfFile(url: string): Promise<string | null> {
  const { slugByUrl, slugs } = await files();
  const name = url.slice(url.lastIndexOf("/") + 1).replace(/\.(pdf|epub)$/i, "");
  return slugByUrl.get(url) ?? (slugs.has(name) ? name : null);
}
