// Classement d'un visiteur d'après son User-Agent, pour les statistiques :
// application Android, mobile, tablette ou ordinateur, puis système et navigateur.
// Module sans dépendance : utilisable côté serveur comme côté client.

export const DEVICES = ["desktop", "mobile", "tablet", "app"] as const;
export type Device = (typeof DEVICES)[number] | "other";

export const DEVICE_LABELS: Record<Device, string> = {
  desktop: "Ordinateur",
  mobile: "Mobile",
  tablet: "Tablette",
  app: "App Android",
  other: "Inconnu",
};

/**
 * @param touch vrai si le navigateur annonce un écran tactile : un iPad récent se
 * présente comme un Mac, seul cet indice (envoyé par le lecteur) permet de le reconnaître.
 */
export function deviceFromUA(ua: string | null | undefined, touch = false): Device {
  if (!ua) return "other";
  // L'app Android (Flutter, package http) envoie « Dart/x.y (dart:io) »
  if (/^Dart\//.test(ua)) return "app";
  if (/iPad|Tablet|PlayBook|Silk\/|Kindle/i.test(ua) || (/Android/i.test(ua) && !/Mobi/i.test(ua))) return "tablet";
  if (/Mobi|iPhone|iPod|Android|Windows Phone|Opera Mini/i.test(ua)) return "mobile";
  if (touch && /Macintosh/.test(ua)) return "tablet";
  return "desktop";
}

export function osFromUA(ua: string | null | undefined, touch = false): string {
  if (!ua) return "Inconnu";
  if (/^Dart\//.test(ua)) return "Android";
  if (/Android/i.test(ua)) return "Android";
  if (/iPhone|iPad|iPod/i.test(ua) || (touch && /Macintosh/.test(ua))) return "iOS";
  if (/Windows/i.test(ua)) return "Windows";
  if (/Macintosh|Mac OS X/i.test(ua)) return "macOS";
  if (/CrOS/.test(ua)) return "ChromeOS";
  if (/Linux/i.test(ua)) return "Linux";
  return "Autre";
}

/** Systèmes suivis sur téléphone et tablette. */
export type MobileOs = "android" | "ios" | "other";

export function mobileOsFromUA(ua: string | null | undefined, touch = false): MobileOs {
  const os = osFromUA(ua, touch);
  return os === "Android" ? "android" : os === "iOS" ? "ios" : "other";
}

// L'ordre compte : Edge, Opera, Samsung… contiennent aussi « Chrome » et « Safari »
export function browserFromUA(ua: string | null | undefined): string {
  if (!ua) return "Inconnu";
  if (/^Dart\//.test(ua)) return "Application";
  if (/FBAN|FBAV|FB_IAB/.test(ua)) return "Facebook (intégré)";
  if (/Instagram/.test(ua)) return "Instagram (intégré)";
  if (/SamsungBrowser/.test(ua)) return "Samsung Internet";
  if (/Edg(e|A|iOS)?\//.test(ua)) return "Edge";
  if (/OPR\/|Opera/.test(ua)) return "Opera";
  if (/Firefox|FxiOS/.test(ua)) return "Firefox";
  if (/Chrome|CriOS/.test(ua)) return "Chrome";
  if (/Safari/.test(ua)) return "Safari";
  return "Autre";
}
