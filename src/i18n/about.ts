import type { Locale } from "./config";

interface AboutDetails {
  sections: { title: string; paragraphs: string[] }[];
  publisherTitle: string;
  publisher: string;
  contact: string;
}

/**
 * Page « À propos » : d'où viennent les livres, comment les droits sont contrôlés, qui publie
 * le site. FR et EN seulement ; les autres langues gardent les textes de `messages`.
 * L'éditeur est celui des mentions légales : garder les deux identiques.
 */
export const ABOUT_DETAILS: Partial<Record<Locale, AboutDetails>> = {
  fr: {
    sections: [
      {
        title: "D'où viennent les livres",
        paragraphs: [
          "La plupart des textes viennent de Project Gutenberg, dont les bénévoles transcrivent et relisent des livres anciens depuis 1971. D'autres sont des éditions numérisées par des bibliothèques et déposées sur Internet Archive. Les livres en arabe viennent de Wikisource et les livres audio de LibriVox.",
          "À partir des textes de Project Gutenberg, nous fabriquons des PDF légers, faciles à lire sur un téléphone. Chaque PDF peut aussi se lire dans le navigateur, qui retient la page où vous vous êtes arrêté.",
        ],
      },
      {
        title: "Comment nous présentons les livres",
        paragraphs: [
          "Pour les œuvres les plus lues, nous rédigeons une présentation : de quoi parle le livre, dans quel contexte il a paru, à qui il peut plaire et par où commencer. Quand un résumé vient de Wikipédia, la source est indiquée sous le texte.",
          "Les collections et le blog servent à choisir : classiques courts, œuvres au programme du bac, romans adaptés au cinéma.",
        ],
      },
      {
        title: "Comment nous contrôlons les droits",
        paragraphs: [
          "Nous appliquons la règle européenne : une œuvre est libre 70 ans après la mort de son auteur, et de son traducteur pour une traduction. Un livre libre aux États-Unis mais encore protégé en Europe n'est donc pas proposé quand nous connaissons ces dates.",
          "Une erreur reste possible. Si un livre ne devrait pas être ici, écrivez-nous : nous le retirons après vérification.",
        ],
      },
    ],
    publisherTitle: "Qui publie ce site",
    publisher:
      "Livres PDF Gratuits est un site indépendant, édité depuis le Maroc par Mustapha Essaadaoui. Il n'est lié ni à Project Gutenberg, ni à Internet Archive, ni à Wikipédia.",
    contact: "Une question, une erreur dans une fiche, un livre à suggérer ?",
  },
  en: {
    sections: [
      {
        title: "Where the books come from",
        paragraphs: [
          "Most texts come from Project Gutenberg, whose volunteers have been transcribing and proofreading old books since 1971. Others are editions scanned by libraries and shared on the Internet Archive. Arabic books come from Wikisource, and audiobooks from LibriVox.",
          "From the Project Gutenberg texts we make light PDF files that are easy to read on a phone. Every PDF can also be read in the browser, which remembers the page where you stopped.",
        ],
      },
      {
        title: "How we present the books",
        paragraphs: [
          "For the most widely read works we write a presentation: what the book is about, when and how it appeared, who may enjoy it and where to start. When a summary comes from Wikipedia, the source is shown under the text.",
          "Collections and the blog are there to help you choose, from free audiobooks to novels adapted for the screen.",
        ],
      },
      {
        title: "How we check copyright",
        paragraphs: [
          "We follow the European rule: a work is free 70 years after the death of its author, and of its translator if it is a translation. A book that is free in the United States but still protected in Europe is therefore not offered when we know those dates.",
          "Mistakes are possible. If a book should not be here, write to us and we will remove it once we have checked.",
        ],
      },
    ],
    publisherTitle: "Who publishes this site",
    publisher:
      "Livres PDF Gratuits is an independent site, published from Morocco by Mustapha Essaadaoui. It is not affiliated with Project Gutenberg, the Internet Archive or Wikipedia.",
    contact: "A question, a mistake on a page, a book to suggest?",
  },
};
