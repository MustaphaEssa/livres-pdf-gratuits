// Filtre les aspirateurs de catalogue : un lecteur humain télécharge quelques livres par
// jour, pas des dizaines. Au-delà de la limite, les téléchargements d'une même adresse IP
// ne sont plus ajoutés aux statistiques (le fichier reste servi, comme pour les autres filtres).
import prisma from "@/lib/db";

/** Nombre maximal de livres différents comptés par adresse IP sur 24 h. */
export const MAX_BOOKS_PER_IP_PER_DAY = 8;

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Vrai si cette IP a déjà téléchargé (et vu compter) trop de livres différents sur 24 h.
 * Sans IP connue, on ne peut rien conclure : faux. En cas d'erreur base, faux aussi :
 * mieux vaut compter un téléchargement de trop que bloquer un lecteur.
 */
export async function isDownloadAbuse(ipAddress: string | null, bookId: string): Promise<boolean> {
  if (!ipAddress) return false;
  try {
    const rows = await prisma.download.findMany({
      where: { ipAddress, createdAt: { gte: new Date(Date.now() - DAY_MS) } },
      distinct: ["bookId"],
      select: { bookId: true },
      take: MAX_BOOKS_PER_IP_PER_DAY + 1,
    });
    // Un livre déjà compté pour cette IP ne fait pas grossir la liste
    if (rows.some((r) => r.bookId === bookId)) return false;
    return rows.length >= MAX_BOOKS_PER_IP_PER_DAY;
  } catch (e) {
    console.error("isDownloadAbuse error:", e);
    return false;
  }
}
