import "server-only";
import { cache } from "react";
import prisma from "@/lib/db";

// Forme des paramètres exposés au site public (valeurs non nulles garanties
// via des valeurs par défaut)
export interface PublicSettings {
  siteName: string;
  siteDescription: string;
  logo: string | null;
  email: string | null;
  telephone: string | null;
  address: string | null;
  googleAnalyticsId: string | null;
  facebook: string | null;
  twitter: string | null;
  instagram: string | null;
  youtube: string | null;
  tiktok: string | null;
  pinterest: string | null;
  heroTitle: string | null;
  heroSubtitle: string | null;
  featuredBooksCount: number;
}

export const SETTINGS_DEFAULTS: PublicSettings = {
  siteName: "Livre PDF Gratuit",
  siteDescription:
    "Près de 10 000 livres libres de droits, dont 4 000 en français, à lire en ligne ou en PDF. Et des guides pour réviser les œuvres au programme. Sans compte.",
  logo: null,
  email: "contact@livrespdfgratuits.com",
  telephone: "+212635188930",
  address: "Maroc",
  googleAnalyticsId: null,
  facebook: "https://www.facebook.com/LivrePdfGratuit",
  twitter: null,
  instagram: "https://www.instagram.com/free_pdf_ebooks/",
  youtube: null,
  tiktok: "https://www.tiktok.com/@livrespdfgratuits",
  pinterest: "https://www.pinterest.com/freebooksepub/",
  heroTitle: null,
  heroSubtitle: null,
  featuredBooksCount: 6,
};

// Récupère les paramètres du site, mis en cache sur la durée de la requête
// (plusieurs composants peuvent l'appeler sans multiplier les requêtes SQL).
// Ne lève jamais : renvoie les valeurs par défaut en cas d'absence ou d'erreur.
export const getSiteSettings = cache(async (): Promise<PublicSettings> => {
  try {
    const s = await prisma.siteSettings.findUnique({ where: { id: "default" } });
    if (!s) return SETTINGS_DEFAULTS;
    return {
      siteName: s.siteName || SETTINGS_DEFAULTS.siteName,
      siteDescription: s.siteDescription || SETTINGS_DEFAULTS.siteDescription,
      logo: s.logo,
      email: s.email || SETTINGS_DEFAULTS.email,
      telephone: s.telephone || SETTINGS_DEFAULTS.telephone,
      address: s.address || SETTINGS_DEFAULTS.address,
      googleAnalyticsId: s.googleAnalyticsId,
      facebook: s.facebook || SETTINGS_DEFAULTS.facebook,
      twitter: s.twitter,
      instagram: s.instagram || SETTINGS_DEFAULTS.instagram,
      youtube: s.youtube,
      tiktok: s.tiktok || SETTINGS_DEFAULTS.tiktok,
      pinterest: s.pinterest || SETTINGS_DEFAULTS.pinterest,
      heroTitle: s.heroTitle,
      heroSubtitle: s.heroSubtitle,
      featuredBooksCount: s.featuredBooksCount || SETTINGS_DEFAULTS.featuredBooksCount,
    };
  } catch {
    return SETTINGS_DEFAULTS;
  }
});
