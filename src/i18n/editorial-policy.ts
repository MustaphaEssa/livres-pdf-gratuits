import type { Locale } from "./config";
import { EDITORIAL_POLICY_NAV } from "./editorial-policy-nav";

interface EditorialPolicy {
  title: string;
  intro: string;
  sections: { title: string; paragraphs: string[] }[];
  contact: string;
}

/**
 * Page « Politique éditoriale ». N'y écrire que ce que le site fait vraiment : elle engage
 * l'éditeur auprès des lecteurs (et de Google). Garder FR et EN identiques sur le fond, et
 * cohérents avec `about.ts`.
 */
const fr: EditorialPolicy = {
  title: EDITORIAL_POLICY_NAV.fr!,
  intro: "Comment nous choisissons les livres, comment nous écrivons nos textes et comment nous corrigeons nos erreurs.",
  sections: [
    {
      title: "Les livres que nous proposons",
      paragraphs: [
        "Nous proposons des livres du domaine public, et des livres partagés par leurs auteurs, signalés par la mention « Partagé par l'auteur ». Pour le domaine public, nous appliquons la règle européenne : 70 ans après la mort de l'auteur et, pour une traduction, du traducteur.",
        "Quand nous découvrons qu'un livre est encore protégé, nous le retirons, même s'il est libre aux États-Unis. Si vous avez un doute sur un livre, signalez-le-nous.",
      ],
    },
    {
      title: "Nos présentations de livres",
      paragraphs: [
        "Une présentation doit aider à décider : de quoi parle le livre, ce que contient exactement cette édition, à qui elle convient. Si un fichier ne contient qu'un tome ou une version abrégée, nous essayons de le dire clairement.",
        "Tous les livres n'ont pas encore de présentation. Nous commençons par les plus connus et en ajoutons au fur et à mesure. Quand un résumé vient de Wikipédia, la source est indiquée sous le texte.",
      ],
    },
    {
      title: "Nos articles et nos guides",
      paragraphs: [
        "Dans nos guides de lecture, les citations sont vérifiées dans le texte du livre, et les numéros de page renvoient au PDF du site. Les informations extérieures, comme un programme scolaire ou une date d'examen, sont données avec leur source.",
        "Ces guides aident à lire et à réviser. Ils ne remplacent pas le cours d'un professeur.",
      ],
    },
    {
      title: "L'usage de l'intelligence artificielle",
      paragraphs: [
        "Nous utilisons des outils d'intelligence artificielle pour préparer une partie de nos présentations et de nos guides. Ils travaillent à partir du texte des livres, et les faits et les citations sont contrôlés dans ce texte. Une erreur peut malgré tout nous échapper : dites-le-nous.",
      ],
    },
    {
      title: "Les avis des lecteurs",
      paragraphs: [
        "Les notes et les commentaires sont ceux des visiteurs. Nous n'en écrivons pas et nous n'en achetons pas. Nous pouvons retirer un message injurieux, publicitaire ou sans rapport avec le livre.",
      ],
    },
    {
      title: "Publicité et indépendance",
      paragraphs: [
        "La lecture et le téléchargement sont gratuits. Le site peut afficher de la publicité pour payer son hébergement. Les annonceurs ne choisissent ni les livres, ni les textes, ni leur place dans nos sélections.",
      ],
    },
    {
      title: "Corriger une erreur",
      paragraphs: [
        "Une date fausse, un mauvais auteur, un fichier abîmé, une citation inexacte : écrivez-nous en donnant l'adresse de la page. Nous vérifions, puis nous corrigeons la page ou nous retirons le livre.",
      ],
    },
  ],
  contact: "Nous écrire :",
};

const en: EditorialPolicy = {
  title: EDITORIAL_POLICY_NAV.en!,
  intro: "How we choose books, how we write our texts and how we correct our mistakes.",
  sections: [
    {
      title: "The books we offer",
      paragraphs: [
        "We offer books in the public domain, and books shared by their own authors, which are marked as such. For the public domain we follow the European rule: 70 years after the death of the author and, for a translation, of the translator.",
        "When we find that a book is still protected, we remove it, even if it is free in the United States. If you have doubts about a book, please tell us.",
      ],
    },
    {
      title: "Our book presentations",
      paragraphs: [
        "A presentation should help you decide: what the book is about, what this edition contains, and who it suits. If a file holds only one volume or an abridged version, we try to say so clearly.",
        "Not every book has a presentation yet. We start with the best known and add more over time. When a summary comes from Wikipedia, the source is shown under the text.",
      ],
    },
    {
      title: "Our articles and guides",
      paragraphs: [
        "In our reading guides, quotations are checked against the text of the book, and page numbers refer to the PDF on this site. Outside information, such as a school syllabus or an exam date, is given with its source.",
        "These guides help with reading and revision. They do not replace a teacher.",
      ],
    },
    {
      title: "How we use artificial intelligence",
      paragraphs: [
        "We use artificial intelligence tools to prepare some of our presentations and guides. They work from the text of the books, and facts and quotations are checked against that text. A mistake can still get past us: please let us know.",
      ],
    },
    {
      title: "Readers' reviews",
      paragraphs: [
        "Ratings and comments come from visitors. We do not write them and we do not buy them. We may remove a message that is abusive, promotional or unrelated to the book.",
      ],
    },
    {
      title: "Advertising and independence",
      paragraphs: [
        "Reading and downloading are free. The site may show advertising to pay for its hosting. Advertisers do not choose the books, the texts or their place in our selections.",
      ],
    },
    {
      title: "Correcting a mistake",
      paragraphs: [
        "A wrong date, the wrong author, a damaged file, an inaccurate quotation: write to us with the address of the page. We check, then correct the page or remove the book.",
      ],
    },
  ],
  contact: "Write to us:",
};

export function editorialPolicy(locale: Locale): EditorialPolicy {
  return locale === "fr" ? fr : en;
}
