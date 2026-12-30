/**
 * Adresse interne : next.config.ts y réécrit /uploads/books/* AVANT que Next ne serve
 * lui-même les fichiers présents au démarrage. Sans ce détour, le contrôle des livres
 * dépubliés (route /uploads) ne serait jamais appelé pour eux.
 */
export { GET, HEAD } from "@/app/uploads/[...path]/route";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
