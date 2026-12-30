import { NextRequest, NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, verifySessionToken } from "@/lib/auth";
import { pageLimit } from "@/lib/page-limit";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  LOCALE_HEADER,
  isLocale,
  localeFromAcceptLanguage,
  localizePath,
  stripLocale,
  type Locale,
} from "@/i18n/config";

// 1) /admin/* : protégé par session (sauf la page de connexion).
// 2) Pages publiques : la langue vient du préfixe d'URL.
//    /en/catalogue  → réécrit en /catalogue avec l'en-tête x-locale: en
//    /fr/catalogue  → redirigé (308) vers /catalogue (le français n'a pas de préfixe)
//    /catalogue     → x-locale: fr
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // www.livrespdfgratuits.com → livrespdfgratuits.com (301) : une seule adresse
  // pour Google, sinon chaque page existe en double (www et sans www).
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "").toLowerCase();
  if (host.startsWith("www.")) {
    const target = `https://${host.slice(4)}${pathname}${request.nextUrl.search}`;
    return NextResponse.redirect(target, 301);
  }

  // Adresse encodée (/uploads/%62ooks/x.pdf) : Next la décode pour servir le fichier, mais elle
  // échappe à la réécriture de next.config.ts, donc au contrôle des livres dépubliés.
  if (pathname.includes("%")) {
    if (!pathname.startsWith("/uploads/books/") && isBookFile(pathname)) {
      return new NextResponse("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
    }
    if (UNTOUCHED.test(pathname)) return NextResponse.next();
  }

  if (pathname.startsWith("/admin")) return adminGuard(request);

  const wait = await pageLimit(request.headers);
  if (wait !== null) return tooManyPages(wait);

  const seg = pathname.split("/")[1] ?? "";
  if (isLocale(seg)) {
    const rest = pathname.slice(seg.length + 1) || "/";
    // /fr/… et /xx/admin… (jamais localisé : l'admin doit repasser par son garde)
    if (seg === DEFAULT_LOCALE || /^\/(admin|api|uploads)(\/|$)/.test(rest)) {
      const url = publicUrl(request);
      url.pathname = rest;
      return NextResponse.redirect(url, 308);
    }
    // Segments traduits → route interne (/en/book/x → /livre/x)
    const internal = stripLocale(pathname);
    // Adresse non officielle (ex. /en/livre/x avec des segments français) → forme canonique
    const canonical = localizePath(seg, internal);
    if (canonical !== pathname && request.method === "GET" && !/\/pdf$/.test(internal)) {
      const url = publicUrl(request);
      url.pathname = canonical;
      return NextResponse.redirect(url, 308);
    }
    const url = request.nextUrl.clone();
    url.pathname = internal;
    return withLocale(request, seg, url);
  }

  // Adresse sans préfixe (français) : on oriente le visiteur vers sa langue.
  const target = preferredLocale(request);
  if (target !== DEFAULT_LOCALE) {
    const url = publicUrl(request);
    url.pathname = localizePath(target as Locale, pathname);
    const res = NextResponse.redirect(url, 307);
    res.headers.set("Vary", "Accept-Language, Cookie");
    res.headers.set("Cache-Control", "private, no-store");
    return res;
  }

  return withLocale(request, DEFAULT_LOCALE);
}

// Robots de Google sans « bot » dans leur nom : Google-InspectionTool (Search Console),
// GoogleOther, Mediapartners-Google. Pas « google » seul : l'application Google sur Android
// s'annonce « GoogleApp/… » et ses lecteurs sont de vrais visiteurs.
const BOT_UA = /bot|crawl|spider|slurp|inspectiontool|googleother|mediapartners|facebookexternalhit|embedly|preview|lighthouse/i;

/**
 * Langue vers laquelle rediriger une page française :
 * 1) choix explicite du sélecteur (cookie) ; 2) langue du navigateur (Accept-Language).
 * Jamais pour les robots (Google doit pouvoir indexer les pages françaises),
 * ni pour les requêtes qui ne sont pas une navigation de page (prefetch, PDF, fetch…).
 */
function preferredLocale(request: NextRequest): string {
  if (request.method !== "GET") return DEFAULT_LOCALE;
  const h = request.headers;
  if (BOT_UA.test(h.get("user-agent") ?? "")) return DEFAULT_LOCALE;
  const isDocument =
    h.get("sec-fetch-dest") === "document" || (!h.get("sec-fetch-dest") && (h.get("accept") ?? "").includes("text/html"));
  if (!isDocument || h.get("rsc") || h.get("next-router-prefetch")) return DEFAULT_LOCALE;
  // Routes techniques (fichiers PDF, téléchargements) : pas de redirection
  if (/\/(pdf|telecharger)$/.test(request.nextUrl.pathname)) return DEFAULT_LOCALE;

  const chosen = request.cookies.get(LOCALE_COOKIE)?.value;
  if (isLocale(chosen)) return chosen;
  // Sans en-tête de langue (outils, robots non déclarés), on reste sur la page demandée :
  // une redirection vers /en enverrait vers une fiche en noindex.
  const accept = h.get("accept-language");
  if (!accept) return DEFAULT_LOCALE;
  return localeFromAcceptLanguage(accept);
}

function withLocale(request: NextRequest, locale: string, rewriteTo?: URL) {
  // On écrase toujours l'en-tête : un client ne peut pas imposer sa valeur.
  const headers = new Headers(request.headers);
  headers.set(LOCALE_HEADER, locale);
  return rewriteTo
    ? NextResponse.rewrite(rewriteTo, { request: { headers } })
    : NextResponse.next({ request: { headers } });
}

// Derrière nginx, request.url peut pointer vers l'adresse interne du serveur
// Node (ex. https://localhost:3003) au lieu du domaine public. On reconstruit
// l'origine publique à partir des en-têtes transmis par le proxy.
function publicOrigin(request: NextRequest): string {
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host"))
    ?.split(",")[0]
    .trim();
  // Pas d'en-tête, ou dev local : on garde l'URL de la requête telle quelle.
  if (!host || /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host)) {
    return new URL(request.url).origin;
  }
  const proto = request.headers.get("x-forwarded-proto")?.split(",")[0].trim() || "https";
  return `${proto}://${host}`;
}

// Copie de request.nextUrl, mais sur le domaine public (pour les redirections).
function publicUrl(request: NextRequest): URL {
  return new URL(request.nextUrl.pathname + request.nextUrl.search, publicOrigin(request));
}

function tooManyPages(seconds: number) {
  const minutes = Math.ceil(seconds / 60);
  return new NextResponse(
    `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>429</title>` +
      `<body style="font-family:sans-serif;max-width:32em;margin:15vh auto;padding:0 1em">` +
      `<p>Trop de pages demandées depuis votre connexion. Réessayez dans ${minutes} min.</p>` +
      `<p lang="en">Too many pages requested from your connection. Please try again in ${minutes} min.</p>`,
    {
      status: 429,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Retry-After": String(seconds),
        "Cache-Control": "private, no-store",
      },
    }
  );
}

// Adresses exclues par la première règle du matcher (à garder identique)
const UNTOUCHED = /^\/(api|_next\/static|_next\/image|uploads)|\.[a-zA-Z0-9]+$/;

function isBookFile(pathname: string): boolean {
  try {
    const parts: string[] = [];
    for (const p of decodeURIComponent(pathname).split(/[\\/]+/)) {
      if (p === "..") parts.pop();
      else if (p && p !== ".") parts.push(p);
    }
    return parts[0] === "uploads" && parts[1] === "books";
  } catch {
    return false; // encodage invalide : Next répond 400
  }
}

async function adminGuard(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const session = await verifySessionToken(token, "admin");
  const isLoginPage = pathname === "/admin/login";

  // Déjà connecté sur la page de login -> dashboard
  if (isLoginPage && session) {
    return NextResponse.redirect(new URL("/admin/dashboard", publicOrigin(request)));
  }

  // Page protégée sans session valide -> login
  if (!isLoginPage && !session) {
    const loginUrl = new URL("/admin/login", publicOrigin(request));
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  // Node et non Edge : page-limit vérifie les moteurs de recherche par DNS
  runtime: "nodejs",
  // Toutes les pages, sauf API, fichiers internes Next et fichiers statiques (avec extension).
  // Les routes /uploads et les fichiers SEO (sitemap.xml, robots.txt) sont exclus aussi.
  // Seconde règle : toute adresse contenant « % » (voir isBookFile).
  matcher: ["/((?!api|_next/static|_next/image|uploads|.*\\.[a-zA-Z0-9]+$).*)", "/(.*%.*)"],
};
