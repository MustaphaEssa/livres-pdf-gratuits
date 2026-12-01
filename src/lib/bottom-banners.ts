import { stripLocale } from "@/i18n/config";

// Bandeaux fixés en bas d'écran (application Android, écran d'accueil iOS) : jamais
// sur une fiche livre ni dans le lecteur (ils cacheraient « Lire en ligne »), ni dans
// l'admin, et seulement à partir de la deuxième page de la visite.
const COUNT = "visit-pages";
const LAST = "visit-last-page";
const MIN_PAGES = 2;

/**
 * Note la page affichée et dit si un bandeau peut y apparaître. Un rechargement de la
 * même page ne compte pas. Stockage désactivé : jamais de bandeau (il reviendrait à
 * chaque page).
 */
export function bannerAllowedOn(pathname: string): boolean {
  try {
    let pages = Number(sessionStorage.getItem(COUNT) || 0);
    if (sessionStorage.getItem(LAST) !== pathname) {
      pages += 1;
      sessionStorage.setItem(COUNT, String(pages));
      sessionStorage.setItem(LAST, pathname);
    }
    const path = stripLocale(pathname);
    return pages >= MIN_PAGES && !path.startsWith("/admin") && !path.startsWith("/livre/");
  } catch {
    return false;
  }
}
