// Contrôle des parcours de révision : chaque preuve du quiz et chaque citation doit se trouver
// mot pour mot dans le PDF du site, à la page indiquée. À relancer après un remplacement de PDF.
//   npx tsx scripts/check-study-paths.mjs [dossier des PDF]
import fs from "fs";
import path from "path";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import * as content from "../src/content/study-paths.ts";

const { STUDY_PATHS } = content.default ?? content; // module TypeScript chargé par tsx

const dir = process.argv[2] ?? "public/uploads/books";
const clean = (s) => s.replace(/[*_]/g, "").replace(/’/g, "'").replace(/\s+/g, " ").trim();
let bad = 0;
const fail = (msg) => {
  bad++;
  console.log("ERREUR", msg);
};

for (const [slug, p] of Object.entries(STUDY_PATHS)) {
  const data = new Uint8Array(fs.readFileSync(path.join(dir, `${p.bookSlug}.pdf`)));
  const pdf = await getDocument({ data, verbosity: 0 }).promise;
  const text = {};
  for (let i = 1; i <= pdf.numPages; i++) {
    text[i] = clean((await (await pdf.getPage(i)).getTextContent()).items.map((x) => x.str).join(" "));
  }
  if (pdf.numPages !== p.lastPage) fail(`${slug} : ${pdf.numPages} pages, ${p.lastPage} annoncées`);
  for (const q of p.quiz) {
    if (!text[q.page]?.includes(clean(q.proof))) fail(`${slug} quiz p. ${q.page} : ${q.proof}`);
    if (!q.options[q.answer]) fail(`${slug} quiz sans réponse : ${q.question}`);
  }
  for (const q of p.quotes) {
    if (!text[q.page]?.includes(clean(`${q.start} ${q.end}`))) fail(`${slug} citation p. ${q.page} : ${q.start}`);
  }
  p.parts.forEach((x, i) => {
    if (x.from !== (p.parts[i - 1]?.to ?? 0) + 1) fail(`${slug} : chapitres mal enchaînés à « ${x.title} »`);
  });
  if (p.parts.at(-1).to !== p.chapterPages.length) fail(`${slug} : dernier chapitre manquant`);
  console.log(`${slug} : ${p.quiz.length} questions, ${p.quotes.length} citations, ${pdf.numPages} pages contrôlées`);
}
console.log(bad ? `${bad} erreur(s)` : "Tout est exact.");
process.exitCode = bad ? 1 : 0;
