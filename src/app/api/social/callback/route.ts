import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Adresse de retour OAuth de Pinterest et TikTok : affiche le code à recopier dans
 * « scripts/social-auth.ts ». Rien n'est enregistré ici ; le code seul est inutilisable
 * sans le secret de l'application.
 */
export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const code = params.get("code");
  const text = code
    ? `Code d'autorisation à recopier dans le terminal :\n\n${code}\n`
    : `Aucun code reçu. ${params.get("error_description") ?? params.get("error") ?? ""}\n`;
  return new NextResponse(text, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
