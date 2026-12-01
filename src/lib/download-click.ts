// Filtre anti-robots des téléchargements : une page du site pose un cookie très court
// quand le visiteur touche un bouton de téléchargement. Les robots qui appellent
// directement l'adresse ne l'ont pas : le fichier est servi, mais n'est pas compté.
// Module sans dépendance : utilisable côté serveur comme côté client.

export const DOWNLOAD_CLICK_COOKIE = "dl_click";
/** Durée de vie du cookie, en secondes */
export const DOWNLOAD_CLICK_TTL = 120;

/** Vrai si l'en-tête Cookie atteste un clic récent sur le téléchargement de ce livre. */
export function hasDownloadClick(cookieHeader: string | null | undefined, slug: string): boolean {
  const expected = `${DOWNLOAD_CLICK_COOKIE}=${encodeURIComponent(slug)}`;
  return (cookieHeader ?? "").split(";").some((part) => part.trim() === expected);
}
