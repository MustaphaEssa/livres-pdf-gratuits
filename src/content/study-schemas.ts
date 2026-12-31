// Schéma « Comprendre en un coup d'œil » d'un parcours : personnages, action et thèmes.
// Chaque chapitre indiqué a été relevé dans le texte du livre ; il donne le lien vers la page du PDF.
import type { StudyPath, StudySchema } from "./study-paths";

const SCHEMAS: Record<string, StudySchema> = {
  "therese-raquin": {
    main: [
      { name: "Camille", role: "Cousin et mari de Thérèse, malade depuis l'enfance" },
      { name: "Thérèse", role: "Nièce de Mme Raquin, élevée avec Camille" },
      { name: "Laurent", role: "Ami de Camille, peintre raté, employé" },
    ],
    links: ["mariés sans amour", "amants"],
    crime: { text: "Laurent noie Camille à Saint-Ouen, sous les yeux de Thérèse", chapter: 11 },
    others: [
      { name: "Mme Raquin", role: "Mère de Camille et tante de Thérèse. Paralysée, elle apprend la vérité." },
      { name: "Michaud", role: "Ancien commissaire de police, invité du jeudi. Il ne voit rien." },
      { name: "Olivier et Suzanne", role: "Le fils de Michaud et sa femme, invités du jeudi." },
      { name: "Grivet", role: "Employé, invité du jeudi." },
    ],
    timeline: [
      { title: "L'ennui", text: "Une enfance enfermée, puis un mariage et la boutique à Paris.", from: 1, to: 4 },
      { title: "La passion", text: "Thérèse et Laurent deviennent amants et pensent au crime.", from: 5, to: 10 },
      { title: "Le meurtre", text: "La noyade passe pour un accident.", from: 11, to: 15 },
      { title: "Le mariage", text: "Les amants s'épousent, hantés par le noyé.", from: 16, to: 23 },
      { title: "La vérité", text: "Mme Raquin, paralysée, apprend le crime sans pouvoir parler.", from: 24, to: 28 },
      { title: "La chute", text: "La haine, puis le double suicide devant Mme Raquin.", from: 29, to: 32 },
    ],
    themes: [
      {
        name: "Le noyé qui revient",
        scenes: [
          { label: "le portrait verdâtre", chapter: 6 },
          { label: "la Morgue", chapter: 13 },
          { label: "la nuit de noces", chapter: 21 },
          { label: "les dessins de Laurent", chapter: 25 },
        ],
      },
      {
        name: "Le corps et les nerfs",
        scenes: [
          { label: "la morsure au cou", chapter: 11 },
          { label: "les nuits de terreur", chapter: 22 },
        ],
      },
      {
        name: "Le regard et le silence",
        scenes: [
          { label: "la paralysie", chapter: 26 },
          { label: "la tentative de dénonciation", chapter: 27 },
          { label: "la dernière scène", chapter: 32 },
        ],
      },
    ],
  },
};

export const withSchema = (slug: string, path: StudyPath): StudyPath =>
  SCHEMAS[slug] ? { ...path, schema: SCHEMAS[slug] } : path;
