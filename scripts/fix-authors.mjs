/**
 * Corrige l'auteur d'une liste de livres (scripts/author-fixes/<lot>.json : { slug, old, new, shown? }).
 * `shown` : ancien nom encore écrit dans le texte et le PDF, s'il diffère de `old`.
 *
 *   node scripts/fix-authors.mjs 2026-12-13            # aperçu
 *   node scripts/fix-authors.mjs 2026-12-13 --apply    # applique
 *
 * - Un livre dont l'auteur actuel n'est plus `old` (déjà corrigé à la main) est ignoré.
 * - Le nom est aussi corrigé dans la présentation modèle et sur la page de titre des PDF
 *   créés par le site (pdfkit). Les EPUB viennent de Gutenberg : leur auteur est déjà bon.
 * - Sauvegarde : /home/vcp/auteurs-corriges-<lot>/ (avant.json + PDF d'origine).
 * - Après : couvertures avec generate-covers.mjs --slugs=<sauvegarde>/slugs.json --apply, puis
 *   pages d'auteur vidées à ajouter dans src/lib/author-redirects.ts.
 *
 * pdf-lib n'est pas une dépendance du site : PDF_LIB=/chemin/node_modules/pdf-lib.
 * PDF_DIRS : autres dossiers où chercher les PDF (livres masqués), séparés par « : ».
 */
import { PrismaClient } from "@prisma/client";
import { createRequire } from "node:module";
import { copyFileSync, existsSync, mkdirSync, readFileSync, renameSync, statSync, writeFileSync } from "node:fs";
import { inflateSync } from "node:zlib";
import path from "node:path";
import PDFKit from "pdfkit";

const lot = process.argv[2];
const APPLY = process.argv.includes("--apply");
const fixes = JSON.parse(readFileSync(new URL(`./author-fixes/${lot}.json`, import.meta.url), "utf8"));
// --sans-pdf : ne touche pas aux PDF (pages de titre déjà refaites, ou livres scannés)
const NO_PDF = process.argv.includes("--sans-pdf");
const { PDFDocument, PDFArray, PDFRawStream } = NO_PDF ? {} : createRequire(import.meta.url)(process.env.PDF_LIB ?? "pdf-lib");
const prisma = new PrismaClient();
const DIRS = [path.join(process.cwd(), "public/uploads/books"), ...(process.env.PDF_DIRS ?? "").split(":").filter(Boolean)];
const BACKUP = `${existsSync("/home/vcp") ? "/home/vcp" : "."}/auteurs-corriges-${lot}`;

const slugify = (s) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const letters = (s) => s.normalize("NFD").replace(/[^a-zA-Z0-9]/g, "").toLowerCase();

/** Même page de titre que generatePdf (src/lib/gutenberg.ts). */
function titlePage(title, author) {
  return new Promise((resolve, reject) => {
    const doc = new PDFKit({ size: "A4", margins: { top: 64, bottom: 64, left: 64, right: 64 } });
    const chunks = [];
    doc.on("data", (c) => chunks.push(c)).on("error", reject).on("end", () => resolve(Buffer.concat(chunks)));
    doc.moveDown(6).font("Times-Bold").fontSize(28).text(title, { align: "center" });
    doc.moveDown(1).font("Times-Roman").fontSize(16).text(author, { align: "center" });
    doc.moveDown(4).fontSize(10).fillColor("#666").text("livrespdfgratuits.com — domaine public", { align: "center" });
    doc.end();
  });
}

/** Texte (lettres seules) de la 1re page d'un PDF pdfkit. */
function firstPageText(doc) {
  let c = doc.getPage(0).node.Contents();
  if (c instanceof PDFArray) c = c.lookup(0);
  if (!(c instanceof PDFRawStream)) return "";
  const raw = Buffer.from(c.contents);
  let s;
  try {
    s = inflateSync(raw).toString("latin1");
  } catch {
    s = raw.toString("latin1");
  }
  return letters([...s.matchAll(/<([0-9a-fA-F]+)>/g)].map((m) => Buffer.from(m[1], "hex").toString("latin1")).join(""));
}

/** PDF avec la page de titre refaite, ou null si ce n'est pas un PDF du site portant l'ancien nom. */
async function fixedPdf(file, title, oldName, newName) {
  const doc = await PDFDocument.load(readFileSync(file), { updateMetadata: false });
  const text = firstPageText(doc);
  if (!text.includes("livrespdfgratuitscom") || !text.includes(letters(oldName))) return null;
  const pages = doc.getPageCount();
  const [page] = await doc.copyPages(await PDFDocument.load(await titlePage(title, newName)), [0]);
  const oldContents = doc.getPage(0).node.get(doc.context.obj("Contents")) ?? null;
  doc.removePage(0);
  if (oldContents?.objectNumber) doc.context.delete(oldContents);
  doc.insertPage(0, page);
  doc.setAuthor(newName);
  if (doc.getPageCount() !== pages) throw new Error("nombre de pages différent");
  return Buffer.from(await doc.save());
}

const books = await prisma.book.findMany({ where: { slug: { in: fixes.map((f) => f.slug) } } });
const bySlug = new Map(books.map((b) => [b.slug, b]));
const todo = fixes.filter((f) => bySlug.get(f.slug)?.author === f.old);
console.log(`${fixes.length} correction(s), ${todo.length} à faire, ${fixes.length - todo.length} ignorée(s) (déjà corrigées ou absentes).`);
if (APPLY && todo.length) {
  mkdirSync(`${BACKUP}/pdf`, { recursive: true });
  if (existsSync(`${BACKUP}/avant.json`)) renameSync(`${BACKUP}/avant.json`, `${BACKUP}/avant-${Date.now()}.json`);
  writeFileSync(`${BACKUP}/avant.json`, JSON.stringify(todo.map((f) => bySlug.get(f.slug)), null, 1));
  writeFileSync(`${BACKUP}/slugs.json`, JSON.stringify(fixes.map((f) => f.slug)));
}

const n = { pdf: 0, pdfSansNom: 0, pdfAbsent: 0, erreurs: 0, textes: 0 };
for (const f of todo) {
  const b = bySlug.get(f.slug);
  const data = { author: f.new, authorSlug: slugify(f.new) };
  // « …de X. » ou « …de X, publié en 1857… »
  const model = [".", ","].map((end) => `est un ouvrage de ${f.shown ?? f.old}${end}`).find((m) => b.description?.includes(m));
  if (model) {
    const by = /^(Various|Collectif)$/.test(f.new) ? "collectif" : f.new === "Auteur inconnu" ? "anonyme" : `de ${f.new}`;
    data.description = b.description.replace(model, () => `est un ouvrage ${by}${model.at(-1)}`);
    n.textes++;
  }
  const file = DIRS.map((d) => path.join(d, `${f.slug}.pdf`)).find((p) => existsSync(p));
  if (NO_PDF) n.pdfIgnore = (n.pdfIgnore ?? 0) + 1;
  else if (!file) n.pdfAbsent++;
  else
    try {
      const buf = await fixedPdf(file, b.title, f.shown ?? f.old, f.new);
      if (!buf) {
        n.pdfSansNom++;
        console.log(`  PDF sans l'ancien nom en page 1 : ${f.slug}`);
      } else {
        n.pdf++;
        if (APPLY) {
          const keep = `${BACKUP}/pdf/${f.slug}.pdf`;
          if (!existsSync(keep)) copyFileSync(file, keep);
          writeFileSync(`${file}.tmp`, buf);
          renameSync(`${file}.tmp`, file);
          data.pdfSize = statSync(file).size;
        }
      }
    } catch (e) {
      n.erreurs++;
      console.log(`  PDF en erreur : ${f.slug} — ${e.message}`);
    }
  if (APPLY) await prisma.book.update({ where: { id: b.id }, data });
}
console.log(APPLY ? "Appliqué." : "Aperçu, rien n'a été écrit.", n);
await prisma.$disconnect();
