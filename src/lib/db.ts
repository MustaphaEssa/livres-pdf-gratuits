import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

/** Accès brut : `title` est le titre complet. Réservé à l'admin et aux imports. */
export const adminPrisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = adminPrisma;

/**
 * Accès des pages publiques : `title` est le titre court quand il existe (H1, cartes, Google,
 * partages…), `fullTitle` le titre complet de la notice.
 */
// Deux extensions à la suite : dans une seule, fullTitle lirait le titre déjà raccourci
export const prisma = adminPrisma
  .$extends({
    result: { book: { fullTitle: { needs: { title: true }, compute: (b) => b.title } } },
  })
  .$extends({
    result: {
      book: { title: { needs: { title: true, shortTitle: true }, compute: (b) => b.shortTitle || b.title } },
    },
  });

/** Livre retrouvé par son adresse actuelle ou une ancienne. */
export const bySlug = (slug: string) => ({ OR: [{ slug }, { oldSlugs: { has: slug } }] });

export default prisma;
