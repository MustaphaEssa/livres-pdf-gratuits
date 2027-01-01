/**
 * Ajoute les fiches des livres qui manquent pour les parcours de révision.
 *
 *   node scripts/add-study-books.mjs            # aperçu
 *   node scripts/add-study-books.mjs --apply    # crée les fiches
 *
 * Les PDF doivent déjà être dans public/uploads/books. Ne touche pas à une fiche existante.
 */
import { PrismaClient } from "@prisma/client";
import { existsSync, statSync } from "node:fs";

const BOOKS = [
  {
    // Texte : édition Paul Bonnefon (Bossard, 1922), relue sur Wikisource, domaine public.
    slug: "discours-de-la-servitude-volontaire-etienne-de-la-boetie",
    title: "Discours de la servitude volontaire",
    author: "Étienne de La Boétie",
    authorSlug: "etienne-de-la-boetie",
    language: "fr",
    pageCount: 19,
    publishedYear: 1576,
    sameCategoriesAs: { author: { contains: "Montaigne" } },
    description: `Comment des millions d'hommes peuvent-ils obéir à un seul, qui n'a « que deux yeux » et « que deux mains » ? La Boétie, l'ami de Montaigne, écrit ce texte très jeune, au XVIe siècle. Sa réponse étonne encore : le tyran n'a que la force que le peuple lui donne. « Soyez résolus de ne servir plus, et vous voilà libres. »

L'auteur cherche ensuite pourquoi les hommes ne le font pas. Il trouve trois raisons : l'habitude d'obéir, les jeux et les fêtes qui endorment le peuple, et une chaîne de complices qui profitent du pouvoir. Le Discours est au programme du bac de français 2027, avec le thème « Défendre et entretenir la liberté ».

Ce PDF de 19 pages contient le texte complet de l'édition de Paul Bonnefon (1922). L'orthographe est moderne, mais les mots restent ceux du XVIe siècle : « nourriture » veut dire éducation, et « franchise » veut dire liberté. Les notes de l'éditeur ne sont pas reprises. Un parcours de révision gratuit accompagne la lecture sur le site. L'image est la page de titre de l'édition de 1922 (source : Open Library).`,
  },
  {
    // Texte : édition de 1747 (Wikisource) et ajouts de 1752 (Paris, Duchesne, scan Internet Archive), domaine public ; orthographe modernisée par nous.
    slug: "lettres-d-une-peruvienne-francoise-de-graffigny",
    title: "Lettres d'une Péruvienne",
    author: "Françoise de Graffigny",
    authorSlug: "francoise-de-graffigny",
    language: "fr",
    pageCount: 67,
    publishedYear: 1747,
    sameCategoriesAs: { slug: "manon-lescaut" },
    description: `Zilia doit épouser Aza, l'Inca, quand des soldats espagnols l'enlèvent dans le Temple du Soleil. Un Français, Déterville, la recueille et l'emmène à Paris. Elle ne connaît ni la langue, ni les miroirs, ni les carrosses. À Aza, elle raconte tout ce qu'elle voit, d'abord avec des cordons noués, les quipos, puis avec une plume.

Son regard neuf rend la France étrange et parfois ridicule : la politesse fausse, le pouvoir de l'argent, les couvents forcés, la place faite aux femmes. La fin a surpris les premiers lecteurs, car Zilia y choisit une vie que personne n'attend d'elle. Le roman est au programme du bac de français 2027, avec le parcours « Un nouvel univers s'est offert à mes yeux ».

Ce PDF de 67 pages contient les 41 lettres, avec les notes. Le texte est celui de 1747, complété par les ajouts de 1752 demandés au bac : l'introduction historique et les lettres 28, 29, 30 et 34. L'ancienne lettre 28 est donnée en annexe. Nous avons modernisé l'orthographe. Un parcours de révision gratuit accompagne la lecture sur le site. L'image est la page de titre de l'édition de 1752 (source : Internet Archive).`,
  },
  {
    // Texte : première édition (Revista de Occidente, 1928), Projet Gutenberg n° 72665. Auteur mort en 1936.
    slug: "romancero-gitano-federico-garcia-lorca",
    title: "Romancero gitano",
    author: "Federico García Lorca",
    authorSlug: "federico-garcia-lorca",
    language: "es",
    pageCount: 38,
    publishedYear: 1928,
    sameCategoriesAs: { author: { contains: "Leopardi" } },
    description: `La luna entra en una fragua, baila ante un niño y se lo lleva de la mano por el cielo. Así empieza el Romancero gitano, el libro que hizo famoso a Federico García Lorca en 1928. Sus dieciocho poemas cuentan historias breves de amor, pena y muerte en una Andalucía de leyenda.

Aquí están el Romance sonámbulo, con su « Verde que te quiero verde », la pena de Soledad Montoya, la detención y la muerte de Antoñito el Camborio y la ciudad gitana destruida por la Guardia Civil. Lorca usa el romance, la forma más popular de la poesía española, y lo llena de imágenes nuevas.

Este PDF de 38 páginas reproduce el texto completo de la primera edición, con las dedicatorias. Cada poema empieza en una página nueva. La obra está en la lista de lecturas de la PAU 2027 de Cataluña, y el sitio ofrece un recorrido de estudio gratuito con test, citas y análisis. Imagen: cubierta de la primera edición, 1928 (Biblioteca Nacional de España, vía Wikimedia Commons, licencia CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/).`,
  },
  {
    // EN ATTENTE : on ne sait pas si Wikisource suit le texte de 1931 ou celui de 1933 (droits aux États-Unis).
    // Pour publier : enlever onHold et remettre le parcours dans study-paths.ts et study-programmes.ts.
    // Texte : Wikisource, sans le prologue de 1933. Auteur mort en 1936.
    onHold: true,
    slug: "san-manuel-bueno-martir-miguel-de-unamuno",
    title: "San Manuel Bueno, mártir",
    author: "Miguel de Unamuno",
    authorSlug: "miguel-de-unamuno",
    language: "es",
    pageCount: 23,
    publishedYear: 1931,
    sameCategoriesAs: { slug: "niebla-nivola" },
    description: `Todo el pueblo de Valverde de Lucerna considera a su párroco un santo. Don Manuel consuela a los enfermos, corta leña para los pobres y toca el tamboril en el baile. Pero cuando la gente reza el Credo y llega a « la resurrección de la carne y la vida perdurable », él se calla. ¿Por qué?

Ángela Carballino, que lo quiso como a un padre, escribe años después lo que supo de él. Su hermano Lázaro, que volvió de América sin fe, fue el primero en conocer el secreto. En muy pocas páginas, Unamuno plantea una pregunta difícil: ¿es mejor una verdad que hace sufrir o una ilusión que ayuda a vivir?

Este PDF de 23 páginas contiene la novela completa, publicada en 1931 en La Novela de Hoy, con su epílogo. No incluye el prólogo que el autor añadió en el libro de 1933. La obra figura en la antología de la PAU 2027 de Canarias, y el sitio ofrece un recorrido de estudio gratuito con test, citas y análisis.`,
  },
  {
    // Textes : Garcilaso (éd. 1919), Góngora (éd. 1841), Ducamin (Garnier), Wikisource. Présentations et notes du site.
    slug: "antologia-poetica-del-siglo-de-oro",
    title: "Antología poética del Siglo de Oro",
    author: "Varios autores",
    authorSlug: "varios-autores",
    language: "es",
    pageCount: 24,
    sameCategoriesAs: { author: { contains: "Leopardi" } },
    description: `Quince poemas para descubrir los siglos XVI y XVII españoles, de Garcilaso de la Vega a Quevedo. Son los que la Generalitat de Catalunya ha elegido para la prueba de Literatura castellana de la PAU 2027, reunidos en un solo documento.

Encontrarás tres sonetos de amor de Garcilaso, la Vida retirada de Fray Luis de León y la Noche oscura de San Juan de la Cruz. Góngora aparece con sus versos más populares, como « Ándeme yo caliente y ríase la gente ». Lope de Vega escribe un soneto sobre cómo se escribe un soneto, y Quevedo pasa de la burla de una nariz enorme al miedo a la muerte.

Cada poema empieza en una página nueva, con una frase de presentación y un vocabulario preparados por nuestro sitio. La ortografía se ha modernizado para facilitar la lectura. El PDF tiene 24 páginas, y un recorrido de estudio gratuito ayuda a repasar los temas, la métrica y las citas. La imagen no es la cubierta de esta antología: es la portada de otra colección de la época, Flores de poetas ilustres de España (Valladolid, 1605), tomada de Internet Archive.`,
  },
];

const prisma = new PrismaClient();
for (const { sameCategoriesAs, onHold, ...book } of BOOKS) {
  if (onHold) {
    console.log(`${book.slug} : en attente, non créée.`);
    continue;
  }
  const file = `public/uploads/books/${book.slug}.pdf`;
  const cover = `/uploads/covers/${book.slug}.jpg`;
  if (!existsSync(file)) throw new Error(`PDF absent : ${file}`);
  if (await prisma.book.findUnique({ where: { slug: book.slug } })) {
    console.log(`${book.slug} : la fiche existe déjà.`);
    continue;
  }
  const model = await prisma.book.findFirst({
    where: { ...sameCategoriesAs, isPublished: true },
    select: { categories: { select: { categoryId: true } } },
  });
  const data = {
    ...book,
    descriptionSource: "editorial",
    mediaType: "PDF",
    pdfUrl: `/uploads/books/${book.slug}.pdf`,
    pdfSize: statSync(file).size,
    coverImage: existsSync(`public${cover}`) ? cover : null,
    isPublished: true,
    categories: { create: (model?.categories ?? []).map(({ categoryId }) => ({ categoryId })) },
  };
  console.log(data);
  if (process.argv.includes("--apply")) console.log("Créée :", (await prisma.book.create({ data })).id);
}
if (!process.argv.includes("--apply")) console.log("Aperçu seulement (ajouter --apply).");
await prisma.$disconnect();
