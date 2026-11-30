// Réseaux sociaux du site (adresses modifiables dans Admin > Paramètres).
import type { PublicSettings } from "@/lib/settings";

const NETWORKS = [
  { key: "facebook", name: "Facebook" },
  { key: "instagram", name: "Instagram" },
  { key: "tiktok", name: "TikTok" },
  { key: "pinterest", name: "Pinterest" },
  { key: "twitter", name: "X" },
  { key: "youtube", name: "YouTube" },
] as const;

/** Les réseaux renseignés, dans l'ordre d'affichage. */
export function socialLinks(settings: PublicSettings | null): { name: string; href: string }[] {
  return NETWORKS.flatMap(({ key, name }) => {
    const href = settings?.[key];
    return href ? [{ name, href }] : [];
  });
}
