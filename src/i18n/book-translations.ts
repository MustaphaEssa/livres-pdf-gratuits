import type { Locale } from "./config";

/**
 * Présentations écrites à la main dans une AUTRE langue que celle du livre (la
 * présentation dans la langue du livre est en base, cf. scripts/book-descriptions).
 * À réserver aux fiches que Google montre déjà dans cette langue.
 */
export const BOOK_TRANSLATIONS: Record<string, Partial<Record<Locale, string>>> = {
  "l-ecuyere": {
    en: `L'Écuyère ("The Horsewoman") is a French novel by Paul Bourget, set in the Paris of 1902. Hilda Campbell, not yet twenty-two, trains and shows horses for her father Bob, an English dealer whose stables on the rue de Pomereu are a small corner of England near the Bois de Boulogne.

One April morning in the Bois, a prowler attacks her and a young aristocrat, Jules de Maligny, is hurt coming to her aid. Weeks of rides together follow, then a proposal. But Jules is charming, changeable and short of money, and a wealthy widow, Madame Tournade, has noticed him. Hilda's cousin Jack Corbin, who loves her in silence, sees the danger before she does.

Bourget, a member of the Académie française known for his psychological novels, sets the codes of two worlds against each other: English plain dealing and Parisian high society, stables and drawing rooms, hunting parties and marriages of convenience. The text offered here is the original French, free to read online or download.`,
  },
};
