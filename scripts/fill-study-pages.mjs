// Relève les pages d'un parcours de révision dans le PDF du site et les écrit dans son fichier.
//   npx tsx scripts/fill-study-pages.mjs <clé du parcours> [dossier des PDF] [--dry]
// Pour un fichier où les pages valent 0 :
//  - chapterPages : page où l'on trouve le titre « I », « II »… (seul sur sa ligne), après le début du texte,
//    ou, si le parcours a `unitStarts`, page où commence chaque unité ;
//  - quiz (proof), citations (start + end), passages d'analyse (quote) : page où le texte est trouvé ;
//  - `page: 0 /* qN */` : page de la citation N ; `page: 0 /* zN */` : page de la question N du quiz ;
//  - lastPage : dernière page du PDF.
// Affiche ce qui n'a pas été trouvé : à corriger à la main, puis lancer check-study-paths.mjs.
import fs from "fs";
import path from "path";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import * as content from "../src/content/study-paths.ts";

const { ALL_STUDY_PATHS } = content.default ?? content;
const [key, dirArg] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const dry = process.argv.includes("--dry");
const p = ALL_STUDY_PATHS[key];
if (!p) {
  console.log(`Parcours inconnu : ${key}. Clés : ${Object.keys(ALL_STUDY_PATHS).join(", ")}`);
  process.exit(1);
}
const dir = dirArg ?? "public/uploads/books";
// Même nettoyage que check-study-paths.mjs
const clean = (s) => s.replace(/\[\d+(-[a-z])?\]/g, "").replace(/(^|\s)\d{1,4}(?=\s|$)/g, "$1").replace(/[*_]/g, "").replace(/’/g, "'").replace(/\s+(?=[!?;:])/g, "").replace(/\s+/g, " ").trim();
const roman = (n) => {
  let r = "";
  for (const [v, s] of [[50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]]) while (n >= v) { r += s; n -= v; }
  return r;
};

const data = new Uint8Array(fs.readFileSync(path.join(dir, p.pdfFile ?? `${p.bookSlug}.pdf`)));
const pdf = await getDocument({ data, verbosity: 0 }).promise;
const text = {};
const lines = {};
for (let i = 1; i <= pdf.numPages; i++) {
  const items = (await (await pdf.getPage(i)).getTextContent()).items;
  text[i] = clean(items.map((x) => x.str).join(" "));
  lines[i] = items.map((x) => x.str.trim()).filter(Boolean);
}
const find = (s, from = 1) => {
  const c = clean(s);
  for (let i = from; i <= pdf.numPages; i++) if (text[i].includes(c)) return i;
  return 0;
};
const missing = [];

// Début du texte : la première preuve du quiz, sinon la première citation
const start = Math.max(1, find(p.quiz[0]?.proof ?? "") || find(`${p.quotes[0]?.start} ${p.quotes[0]?.end}`) || 1);
const chapterPages = [];
let from = Math.max(1, start - 1);
for (let n = 1; n <= p.chapterPages.length; n++) {
  if (p.unitStarts) {
    const page = find(p.unitStarts[n - 1], from);
    if (!page) missing.push(`début de l'unité ${n} : ${p.unitStarts[n - 1]}`);
    chapterPages.push(page || from);
    from = page || from;
    continue;
  }
  const names = p.unitNames ? [p.unitNames[n - 1]] : [roman(n), `${roman(n)}.`];
  let page = 0;
  for (let i = from; i <= pdf.numPages && !page; i++) if (lines[i].some((l) => names.includes(l))) page = i;
  if (!page) missing.push(`chapitre ${n} (${names[0]})`);
  chapterPages.push(page || from);
  from = page || from;
}

const quiz = p.quiz.map((q) => find(q.proof, start) || find(q.proof));
const quotes = p.quotes.map((q) => find(`${q.start} ${q.end}`, start) || find(`${q.start} ${q.end}`));
p.quiz.forEach((q, i) => !quiz[i] && missing.push(`quiz ${i} : ${q.proof}`));
p.quotes.forEach((q, i) => !quotes[i] && missing.push(`citation ${i} : ${q.start}`));

console.log(`${key} : ${pdf.numPages} pages, texte à partir de la page ${start}`);
console.log("chapitres :", chapterPages.join(", "));
console.log("quiz :", quiz.join(", "));
console.log("citations :", quotes.join(", "));

// Écriture dans le fichier du parcours
const file = fs.readdirSync("src/content").map((f) => path.join("src/content", f)).find((f) => {
  const s = fs.readFileSync(f, "utf8");
  return f.includes("study-path") && s.includes(`bookSlug: "${p.bookSlug}"`) && s.includes(`title: ${JSON.stringify(p.title)}`);
});
if (!file) {
  console.log("Fichier du parcours introuvable : pages à reporter à la main.");
  process.exit(1);
}
let src = fs.readFileSync(file, "utf8");
src = src.replace(/chapterPages: \[[^\]]*\]/, `chapterPages: [${chapterPages.join(", ")}]`);
src = src.replace(/lastPage: \d+/, `lastPage: ${pdf.numPages}`);
src = src
  .split("\n")
  .map((line) => {
    if (!/page: 0\b/.test(line)) return line;
    const ref = line.match(/page: 0 \/\* ([qz])(\d+) \*\//);
    if (ref) {
      const page = (ref[1] === "q" ? quotes : quiz)[Number(ref[2])];
      return page ? line.replace(ref[0], `page: ${page}`) : line;
    }
    const proof = line.match(/proof: "((?:[^"\\]|\\.)*)"/);
    const quote = line.match(/start: "((?:[^"\\]|\\.)*)", end: "((?:[^"\\]|\\.)*)"/);
    const passage = line.match(/quote: "((?:[^"\\]|\\.)*)"/);
    const s = proof ? proof[1] : quote ? `${quote[1]} ${quote[2]}` : passage ? passage[1] : null;
    if (!s) return line;
    const page = find(JSON.parse(`"${s}"`), start) || find(JSON.parse(`"${s}"`));
    if (!page) {
      if (passage) missing.push(`passage : ${passage[1]}`);
      return line;
    }
    return line.replace(/page: 0\b/, `page: ${page}`);
  })
  .join("\n");
const left = (src.match(/page: 0\b/g) ?? []).length;
if (!dry) fs.writeFileSync(file, src);
console.log(missing.length ? `À corriger à la main :\n- ${missing.join("\n- ")}` : "Tout a été trouvé.");
console.log(`${dry ? "(essai, rien n'est écrit) " : `${file} mis à jour. `}${left} page(s) encore à 0.`);
console.log("Vérifiez quelques chapitres dans le lecteur, puis lancez : npx tsx scripts/check-study-paths.mjs");
