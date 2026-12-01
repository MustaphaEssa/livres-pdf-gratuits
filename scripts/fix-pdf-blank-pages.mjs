/**
 * Répare les PDF générés par le site (pdfkit) qui finissent par des pages vides :
 * une page par numéro, alors que les pages de texte ne sont pas numérotées.
 *
 *   node --env-file=.env scripts/fix-pdf-blank-pages.mjs                  # SIMULATION (défaut)
 *   node --env-file=.env scripts/fix-pdf-blank-pages.mjs --apply          # répare réellement
 *   node --env-file=.env scripts/fix-pdf-blank-pages.mjs --restore <journal>          # simule le retour arrière
 *   node --env-file=.env scripts/fix-pdf-blank-pages.mjs --restore <journal> --apply  # revient en arrière
 *
 *   --slug <slug>   un seul livre        --limit <n>   au plus n réparations
 *
 * Compter environ 1 s par livre : sur tout le catalogue, lancer avec nohup.
 * Chaque fichier réparé grossit d'environ 0,5 Ko par page de texte.
 *
 * Méthode : « mise à jour incrémentale » du PDF. Les octets d'origine ne bougent
 * pas ; on ajoute à la fin du fichier une table des pages sans les pages vides et
 * le numéro sur chaque page de texte. Ni réseau ni régénération depuis Gutenberg.
 * Retour arrière = recouper le fichier à sa taille d'origine (contrôlée par
 * empreinte SHA-256), notée avec pdfSize et pageCount dans le journal
 * reparation-pdf/journal-<date>.jsonl. Aucune copie des fichiers n'est nécessaire.
 *
 * Un fichier n'est remplacé que si le PDF réparé, relu avec pdfjs, a le même
 * texte page par page et le bon numéro sur chaque page. Relançable sans risque.
 */
import { PrismaClient } from "@prisma/client";
import { createHash } from "crypto";
import { appendFile, chmod, mkdir, readFile, rename, stat, unlink, writeFile } from "fs/promises";
import path from "path";

const args = process.argv.slice(2);
const option = (name) => {
  const i = args.indexOf(name);
  if (i < 0) return null;
  const v = args[i + 1];
  if (!v || v.startsWith("--")) throw new Error(`Valeur manquante après ${name}`);
  return v;
};
const KNOWN = ["--apply", "--restore", "--slug", "--limit"];
for (const a of args) {
  if (a.startsWith("--") && !KNOWN.includes(a)) throw new Error(`Option inconnue : ${a}`);
}
const APPLY = args.includes("--apply");
const RESTORE = option("--restore");
const SLUG = option("--slug");
const LIMIT = option("--limit") === null ? Infinity : Number(option("--limit"));
if (!(LIMIT > 0)) throw new Error("--limit attend un nombre positif");

const PUBLIC_DIR = path.join(process.cwd(), "public");
const JOURNAL_DIR = path.join(process.cwd(), "reparation-pdf");
const FOOTER_MAX_Y = 50; // le numéro est à ~34 pt du bas, le texte au-dessus de 64 pt

const prisma = new PrismaClient();
const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");
const mo = (n) => `${(n / 1048576).toFixed(1)} Mo`;

function localPath(pdfUrl) {
  const abs = path.resolve(PUBLIC_DIR, pdfUrl.replace(/^\/+/, ""));
  return abs.startsWith(PUBLIC_DIR + path.sep) ? abs : null;
}

// Remplace le contenu d'un fichier sans jamais le laisser à moitié écrit.
async function replaceFile(file, buf) {
  const { mode } = await stat(file);
  const tmp = `${file}.fix.tmp`;
  try {
    await writeFile(tmp, buf);
    await chmod(tmp, mode & 0o777);
    await rename(tmp, file);
  } catch (e) {
    await unlink(tmp).catch(() => {});
    throw e;
  }
}

// ---------------------------------------------------------------- lecture (pdfjs)

async function readPages(buf) {
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  const task = pdfjs.getDocument({
    data: new Uint8Array(buf), // copie : pdfjs s'approprie le tampon
    isEvalSupported: false,
    useWorkerFetch: false,
    verbosity: 0,
  });
  try {
    const doc = await task.promise;
    const { info } = await doc.getMetadata();
    const pages = [];
    for (let n = 1; n <= doc.numPages; n++) {
      const page = await doc.getPage(n);
      const items = (await page.getTextContent()).items.filter((i) => i.str?.trim());
      const text = (list) => list.map((i) => i.str).join(" ").trim();
      pages.push({
        all: text(items),
        body: text(items.filter((i) => i.transform[5] >= FOOTER_MAX_Y)),
        footer: text(items.filter((i) => i.transform[5] < FOOTER_MAX_Y)),
      });
      page.cleanup();
    }
    return { producer: info?.Producer, pages };
  } finally {
    await task.destroy();
  }
}

/**
 * Signature exacte du défaut : N = 2C − 1 pages, la 1re porte la mention du site,
 * les C − 1 dernières ne contiennent que « 1 », « 2 », … « C − 1 », et aucune
 * des pages de texte n'a de numéro.
 */
function diagnose({ producer, pages }) {
  if (producer !== "PDFKit" || !pages[0]?.all.includes("livrespdfgratuits.com")) return { state: "autre" };
  const total = pages.length;
  const kept = (total + 1) / 2;
  const broken =
    total >= 3 &&
    Number.isInteger(kept) &&
    pages.slice(kept).every((p, i) => p.all === String(i + 1)) &&
    pages.slice(0, kept).every((p) => p.footer === "" && !/^\d+$/.test(p.all));
  if (broken) return { state: "defaut", total, kept };
  // Une dernière page réduite à un nombre sans la signature complète : à examiner.
  return { state: /^\d+$/.test(pages[total - 1].all) ? "suspect" : "sain" };
}

// ---------------------------------------------------------------- réparation

// Lit la table xref classique écrite par pdfkit (une seule section).
function parsePdf(buf) {
  const src = buf.toString("latin1"); // 1 caractère = 1 octet
  const startxref = Number(/startxref\s+(\d+)\s+%%EOF\s*$/.exec(src)?.[1]);
  if (!startxref || !src.startsWith("xref", startxref)) throw new Error("table xref introuvable");
  const head = /xref\s+0\s+(\d+)\s+/y;
  head.lastIndex = startxref;
  const count = Number(head.exec(src)?.[1]);
  if (!count) throw new Error("table xref inattendue");
  const entry = /(\d{10}) (\d{5}) ([nf])\s+/y;
  entry.lastIndex = head.lastIndex;
  const offsets = new Map();
  for (let num = 0; num < count; num++) {
    const m = entry.exec(src);
    if (!m) throw new Error("entrée xref illisible");
    if (m[3] === "n") offsets.set(num, Number(m[1]));
  }
  const trailer = src.slice(entry.lastIndex);
  if (!trailer.startsWith("trailer") || trailer.includes("/Prev") || trailer.includes("/Encrypt")) {
    throw new Error("trailer inattendu");
  }
  // Corps d'un objet sans flux (dictionnaire de page, ressources, police…).
  const object = (num) => {
    const at = offsets.get(num);
    const open = `${num} 0 obj`;
    if (at === undefined || !src.startsWith(open, at)) throw new Error(`objet ${num} introuvable`);
    return src.slice(at + open.length, src.indexOf("endobj", at)).trim();
  };
  return { startxref, count, trailer, object };
}

function ref(dict, key) {
  const num = Number(new RegExp(`/${key}\\s+(\\d+)\\s+0\\s+R`).exec(dict)?.[1]);
  if (!num) throw new Error(`référence /${key} introuvable`);
  return num;
}

function repair(buf, kept) {
  const pdf = parsePdf(buf);
  const root = ref(pdf.trailer, "Root");
  const pagesNum = ref(pdf.object(root), "Pages");
  const pagesDict = pdf.object(pagesNum);
  const kids = [...(/\/Kids\s*\[([^\]]*)\]/.exec(pagesDict)?.[1] ?? "").matchAll(/(\d+)\s+0\s+R/g)].map((m) =>
    Number(m[1])
  );
  if (kids.length !== 2 * kept - 1) throw new Error("arbre des pages inattendu");

  let next = pdf.count;
  const updates = []; // [numéro d'objet, corps]
  const stream = (body) => {
    const num = next++;
    updates.push([num, `<<\n/Length ${body.length}\n>>\nstream\n${body}\nendstream`]);
    return num;
  };

  const font = next++;
  updates.push([font, "<<\n/Type /Font\n/BaseFont /Times-Roman\n/Subtype /Type1\n/Encoding /WinAnsiEncoding\n>>"]);
  const save = stream("q"); // isole l'état graphique laissé par la page d'origine

  for (let i = 1; i < kept; i++) {
    const pageNum = kids[i];
    const page = pdf.object(pageNum);
    const content = ref(page, "Contents");
    const resNum = ref(page, "Resources");
    const resources = pdf.object(resNum);
    const box = /\/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)\s*\]/.exec(page);
    if (!box) throw new Error("format de page introuvable");
    const label = String(i);
    // Times-Roman : chiffres de 500/1000, jambage haut 683/1000 ; corps 9.
    const x = (Number(box[1]) - label.length * 4.5) / 2;
    const y = 40 - 0.683 * 9;
    const number = stream(
      `Q\nq\nBT\n/FNumero 9 Tf\n0.533333 0.533333 0.533333 rg\n` +
        `1 0 0 1 ${x.toFixed(3)} ${y.toFixed(3)} Tm\n(${label}) Tj\nET\nQ`
    );
    if (!/\/Font\s*<</.test(resources)) throw new Error("ressources sans police");
    updates.push([resNum, resources.replace(/\/Font\s*<</, (m) => `${m}\n/FNumero ${font} 0 R`)]);
    updates.push([
      pageNum,
      page.replace(/\/Contents\s+\d+\s+0\s+R/, `/Contents [${save} 0 R ${content} 0 R ${number} 0 R]`),
    ]);
  }

  updates.push([
    pagesNum,
    pagesDict
      .replace(/\/Count\s+\d+/, `/Count ${kept}`)
      .replace(/\/Kids\s*\[[^\]]*\]/, `/Kids [${kids.slice(0, kept).map((n) => `${n} 0 R`).join(" ")}]`),
  ]);

  updates.sort((a, b) => a[0] - b[0]);
  let out = "\n";
  const xref = ["0 1\n0000000000 65535 f \n"];
  for (const [num, body] of updates) {
    xref.push(`${num} 1\n${String(buf.length + out.length).padStart(10, "0")} 00000 n \n`);
    out += `${num} 0 obj\n${body}\nendobj\n`;
  }
  const at = buf.length + out.length;
  const keep = (re) => re.exec(pdf.trailer)?.[0] ?? "";
  out +=
    `xref\n${xref.join("")}trailer\n<<\n/Size ${next}\n/Root ${root} 0 R\n` +
    `${keep(/\/Info\s+\d+\s+0\s+R/)}\n${keep(/\/ID\s*\[[^\]]*\]/)}\n/Prev ${pdf.startxref}\n>>\n` +
    `startxref\n${at}\n%%EOF\n`;
  return Buffer.concat([buf, Buffer.from(out, "latin1")]);
}

// Relit le résultat : mêmes textes, sans page vide, numéro sur la bonne page.
async function verify(fixed, before, kept) {
  const { pages } = await readPages(fixed);
  if (pages.length !== kept) throw new Error(`vérification : ${pages.length} pages au lieu de ${kept}`);
  pages.forEach((p, i) => {
    if (!p.body || p.body !== before[i].body) throw new Error(`vérification : texte modifié page ${i + 1}`);
    if (p.footer !== (i ? String(i) : "")) throw new Error(`vérification : numéro faux page ${i + 1}`);
  });
}

// ---------------------------------------------------------------- modes

async function fix() {
  const books = await prisma.book.findMany({
    where: { pdfUrl: { startsWith: "/" }, ...(SLUG ? { slug: SLUG } : {}) },
    select: { id: true, slug: true, pdfUrl: true, pdfSize: true, pageCount: true },
    orderBy: { slug: "asc" },
  });
  // Plusieurs fiches peuvent pointer sur le même fichier.
  const files = new Map();
  for (const b of books) files.set(b.pdfUrl, [...(files.get(b.pdfUrl) ?? []), b]);
  console.log(`${files.size} PDF locaux à examiner ${APPLY ? "(APPLY)" : "(SIMULATION : rien n'est écrit)"}\n`);

  const journal = path.join(JOURNAL_DIR, `journal-${new Date().toISOString().replace(/[:.]/g, "-")}.jsonl`);
  const n = { defaut: 0, sain: 0, autre: 0, suspect: 0, absent: 0, erreur: 0 };
  let removed = 0, sizeBefore = 0, sizeAfter = 0, pageCountFixes = 0;

  for (const [pdfUrl, owners] of files) {
    if (n.defaut >= LIMIT) break;
    const name = owners[0].slug;
    try {
      const file = localPath(pdfUrl);
      const buf = file && (await readFile(file).catch((e) => (e.code === "ENOENT" ? null : Promise.reject(e))));
      if (!buf) {
        n.absent++;
        continue;
      }
      // Filtre rapide : inutile d'analyser les scans venus d'Internet Archive.
      if (!buf.includes("(PDFKit)")) {
        n.autre++;
        continue;
      }
      const before = await readPages(buf);
      const d = diagnose(before);
      if (d.state !== "defaut") {
        n[d.state]++;
        if (d.state === "suspect") console.log(`?  ${name} — dernière page réduite à un nombre, non touché`);
        continue;
      }
      const fixed = repair(buf, d.kept);
      await verify(fixed, before.pages, d.kept);
      const wrongCount = owners.filter((b) => b.pageCount !== d.kept).length;
      if (APPLY) {
        // Journal écrit AVANT toute modification : il suffit à revenir en arrière.
        await mkdir(JOURNAL_DIR, { recursive: true });
        await appendFile(
          journal,
          JSON.stringify({
            pdfUrl,
            oldSize: buf.length,
            oldSha256: sha256(buf),
            newSize: fixed.length,
            newSha256: sha256(fixed),
            books: owners.map(({ id, slug, pdfSize, pageCount }) => ({ id, slug, pdfSize, pageCount })),
          }) + "\n"
        );
        await replaceFile(file, fixed);
        for (const b of owners) {
          await prisma.book.update({ where: { id: b.id }, data: { pdfSize: fixed.length, pageCount: d.kept } });
        }
      }
      n.defaut++;
      removed += d.total - d.kept;
      sizeBefore += buf.length;
      sizeAfter += fixed.length;
      pageCountFixes += wrongCount;
      console.log(
        `${APPLY ? "✓" : "•"}  ${name} — ${d.total} → ${d.kept} pages` +
          (wrongCount ? ` (pageCount ${owners[0].pageCount ?? "vide"} → ${d.kept})` : "")
      );
    } catch (e) {
      n.erreur++;
      console.log(`✗  ${name} — ${e.message} (non modifié sauf si le journal le mentionne)`);
    }
  }

  console.log(
    `\n${APPLY ? "Réparés" : "À réparer"} : ${n.defaut} fichier(s), ${removed} pages vides` +
      ` · ${mo(sizeBefore)} → ${mo(sizeAfter)} · pageCount à corriger : ${pageCountFixes}\n` +
      `PDFKit sains : ${n.sain} · Autres PDF : ${n.autre} · Suspects : ${n.suspect}` +
      ` · Fichiers absents : ${n.absent} · Erreurs : ${n.erreur}`
  );
  if (APPLY && n.defaut) console.log(`\nJournal (retour arrière) : ${path.relative(process.cwd(), journal)}`);
  if (n.erreur) process.exitCode = 1;
}

async function restore(journalPath) {
  const lines = (await readFile(journalPath, "utf8")).split("\n").filter(Boolean);
  console.log(`${lines.length} entrée(s) ${APPLY ? "(APPLY)" : "(SIMULATION : rien n'est écrit)"}\n`);
  let done = 0, skipped = 0;
  for (const line of lines) {
    const e = JSON.parse(line);
    if (SLUG && !e.books.some((b) => b.slug === SLUG)) continue;
    if (done >= LIMIT) break;
    const name = e.books[0].slug;
    try {
      const file = localPath(e.pdfUrl);
      const buf = await readFile(file);
      const hash = sha256(buf);
      const isOriginal = hash === e.oldSha256;
      // Un fichier remplacé depuis la réparation (réimport, envoi admin) n'est pas touché.
      if (!isOriginal && hash !== e.newSha256) throw new Error("fichier modifié depuis la réparation");
      const original = buf.subarray(0, e.oldSize);
      if (sha256(original) !== e.oldSha256) throw new Error("empreinte d'origine différente");
      if (APPLY) {
        if (!isOriginal) await replaceFile(file, original);
        for (const b of e.books) {
          await prisma.book.updateMany({
            where: { id: b.id },
            data: { pdfSize: b.pdfSize, pageCount: b.pageCount },
          });
        }
      }
      done++;
      console.log(`${APPLY ? "✓" : "•"}  ${name}`);
    } catch (err) {
      skipped++;
      console.log(`✗  ${name} — ${err.message}, ignoré`);
    }
  }
  console.log(`\n${APPLY ? "Restaurés" : "À restaurer"} : ${done} · Ignorés : ${skipped}`);
  if (skipped) process.exitCode = 1;
}

try {
  await (RESTORE ? restore(RESTORE) : fix());
} finally {
  await prisma.$disconnect();
}
