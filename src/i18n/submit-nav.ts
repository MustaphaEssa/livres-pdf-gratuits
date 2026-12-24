// Libellés du bouton « Publier un livre » (en-tête et pied de page, côté navigateur).

import type { Locale } from "./config";

export const SUBMIT_NAV: Record<Locale, string> = {
  fr: "Publier un livre",
  en: "Submit Your Book",
  es: "Publica tu libro",
  ar: "انشر كتابك",
  de: "Buch einreichen",
  it: "Pubblica il tuo libro",
  pt: "Publique o seu livro",
  nl: "Boek insturen",
  ru: "Опубликовать книгу",
  tr: "Kitabını gönder",
  zh: "投稿图书",
  ja: "本を投稿",
};

/** Libellé court du bouton dans la barre d'en-tête (le long n'y tient pas). */
export const SUBMIT_SHORT: Record<Locale, string> = {
  fr: "Publier", en: "Submit", es: "Publicar", ar: "انشر", de: "Einreichen", it: "Pubblica",
  pt: "Publicar", nl: "Insturen", ru: "Издать", tr: "Gönder", zh: "投稿", ja: "投稿",
};
