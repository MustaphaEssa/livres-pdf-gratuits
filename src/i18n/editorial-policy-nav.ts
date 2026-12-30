import type { Locale } from "./config";

// Séparé de editorial-policy.ts : le pied de page est un composant client, il ne doit pas
// embarquer le texte complet de la page.

export const EDITORIAL_POLICY_PATH = "/politique-editoriale";

/** Langues qui ont leur propre texte : les autres affichent l'anglais, en noindex, hors sitemap. */
export const EDITORIAL_POLICY_LOCALES: readonly Locale[] = ["fr", "en"];

export const EDITORIAL_POLICY_NAV: Partial<Record<Locale, string>> = {
  fr: "Politique éditoriale",
  en: "Editorial policy",
};
