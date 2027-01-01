// Contrôle des parcours de révision : chaque preuve du quiz et chaque citation doit se trouver
// mot pour mot dans le PDF du site, à la page indiquée. À relancer après un remplacement de PDF.
//   npx tsx scripts/check-study-paths.mjs [dossier des PDF] [parcours,parcours | 1/3]
// « 1/3 » contrôle le premier tiers : les trois tiers peuvent tourner en même temps.
import fs from "fs";
import path from "path";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import * as content from "../src/content/study-paths.ts";

const { STUDY_PATHS } = content.default ?? content; // module TypeScript chargé par tsx

const dir = process.argv[2] || "public/uploads/books";
const only = process.argv[3] ?? "1/1";
const share = /^(\d+)\/(\d+)$/.exec(only);
const paths = Object.entries(STUDY_PATHS).filter(([slug], i) =>
  share ? i % Number(share[2]) === Number(share[1]) - 1 : only.split(",").includes(slug)
);
if (!paths.length) throw new Error(`Aucun parcours : ${only}`);
// Retire aussi les appels de note [327] et les numéros de vers imprimés dans les éditions savantes
const clean = (s) => s.replace(/\[\d+(-[a-z])?\]/g, "").replace(/(^|\s)\d{1,4}(?=\s|$)/g, "$1").replace(/[*_]/g, "").replace(/’/g, "'").replace(/\s+(?=[!?;:])/g, "").replace(/\s+/g, " ").trim();
let bad = 0;
const fail = (msg) => {
  bad++;
  console.log("ERREUR", msg);
};

for (const [slug, p] of paths) {
  const data = new Uint8Array(fs.readFileSync(path.join(dir, p.pdfFile ?? `${p.bookSlug}.pdf`)));
  const pdf = await getDocument({ data, verbosity: 0 }).promise;
  const text = {};
  for (let i = 1; i <= pdf.numPages; i++) {
    text[i] = clean((await (await pdf.getPage(i)).getTextContent()).items.map((x) => x.str).join(" "));
  }
  if (pdf.numPages < p.lastPage) fail(`${slug} : ${pdf.numPages} pages, ${p.lastPage} annoncées`);
  for (const q of p.quiz) {
    if (!text[q.page]?.includes(clean(q.proof))) fail(`${slug} quiz p. ${q.page} : ${q.proof}`);
    if (!q.options[q.answer]) fail(`${slug} quiz sans réponse : ${q.question}`);
  }
  for (const q of p.quotes) {
    if (!text[q.page]?.includes(clean(`${q.start} ${q.end}`))) fail(`${slug} citation p. ${q.page} : ${q.start}`);
  }
  for (const q of p.analysis?.passages ?? []) {
    if (!text[q.page]?.includes(clean(q.quote))) fail(`${slug} analyse p. ${q.page} : ${q.quote}`);
  }
  // Chaque unité de lecture appartient à une partie et à une seule
  const covered = p.parts
    .flatMap((x) => x.units ?? Array.from({ length: x.to - x.from + 1 }, (_, i) => x.from + i))
    .sort((a, b) => a - b);
  if (covered.join() !== p.chapterPages.map((_, i) => i + 1).join()) fail(`${slug} : parties incomplètes ou en double`);
  if (p.unitNames && p.unitNames.length !== p.chapterPages.length) fail(`${slug} : noms et pages ne correspondent pas`);
  console.log(`${slug} : ${p.quiz.length} questions, ${p.quotes.length} citations, ${pdf.numPages} pages contrôlées`);
}
console.log(bad ? `${bad} erreur(s)` : `Tout est exact. (${paths.length} parcours)`);
process.exitCode = bad ? 1 : 0;
