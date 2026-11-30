/**
 * Retire les biographies (et portraits) qui ne parlent pas de l'auteur.
 *
 * Par défaut : SIMULATION, rien n'est écrit.
 *
 *   ./node_modules/.bin/tsx scripts/fix-author-bios.ts            # liste les suspects
 *   ./node_modules/.bin/tsx scripts/fix-author-bios.ts --verify   # + contrôle des autres sur Wikipédia (long)
 *   ./node_modules/.bin/tsx scripts/fix-author-bios.ts --apply    # vide bio, traductions et portrait des suspects
 *
 * Options :
 *   --slugs=a,b        ajoute ces auteurs aux suspects (homonymes repérés à la main)
 *   --keep=a,b         retire ces auteurs des suspects
 *   --backup=fichier   où écrire la sauvegarde avant --apply (défaut : dossier courant)
 *   --restore=fichier  remet les valeurs d'une sauvegarde (avec --apply)
 *
 * Suspect = le début de la bio ne cite pas le nom de famille. Les fichiers images ne
 * sont pas supprimés. Ensuite, pour retrouver les bonnes fiches :
 *   ./node_modules/.bin/tsx scripts/fetch-author-images.ts --dry-run --slugs=a,b
 * (déployer le code corrigé AVANT, sinon un import réécrit les mauvaises bios).
 */
import { PrismaClient, Prisma } from "@prisma/client";
import { readFile, writeFile } from "fs/promises";
import { bioMentionsAuthor } from "../src/lib/author-match";
import { fetchAuthorProfile } from "../src/lib/author-bios";

// Contrôlés à la main le 2026-11-30 : bio correcte (vrai nom / graphie) malgré le test.
// (corrado-barbagallo : l'article français écrit « Barbaglio » dès sa première ligne.)
const CORRECT = ["teixeira-de-pascoais", "henriette-roland-holst-van-der-schalk", "corrado-barbagallo"];
// Contrôlés à la main : à vérifier avant d'agir (autre membre de la même famille ?).
const DOUBTFUL = ["montesquiou-fezensac"];

const flag = (name: string) => process.argv.includes(`--${name}`);
const value = (name: string) =>
  process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const list = (name: string) => value(name)?.split(",").filter(Boolean) ?? [];

const prisma = new PrismaClient();
const APPLY = flag("apply");

interface Saved {
  slug: string;
  bio: string | null;
  bioI18n: Prisma.JsonValue;
  image: string | null;
}

async function restore(file: string) {
  const saved = JSON.parse(await readFile(file, "utf8")) as Saved[];
  console.log(`${saved.length} fiche(s) dans la sauvegarde${APPLY ? "" : " (simulation, ajouter --apply)"}`);
  if (!APPLY) return;
  for (const s of saved) {
    await prisma.author.update({
      where: { slug: s.slug },
      data: { bio: s.bio, image: s.image, bioI18n: s.bioI18n === null ? Prisma.DbNull : s.bioI18n },
    });
  }
  console.log("✓ Restauré.");
}

async function main() {
  const from = value("restore");
  if (from) return restore(from);

  const add = new Set(list("slugs"));
  const keep = new Set([...CORRECT, ...DOUBTFUL, ...list("keep")].filter((s) => !add.has(s)));

  const authors = await prisma.author.findMany({
    select: { slug: true, name: true, bio: true, bioI18n: true, image: true, birthYear: true },
    orderBy: { name: "asc" },
  });
  const counts = await prisma.book.groupBy({
    by: ["authorSlug"],
    where: { isPublished: true, authorSlug: { not: null } },
    _count: { _all: true },
  });
  const books = new Map(counts.map((c) => [c.authorSlug, c._count._all]));

  const suspects = authors
    .filter((a) => add.has(a.slug) || (!!a.bio && !keep.has(a.slug) && !bioMentionsAuthor(a.name, a.bio)))
    .sort((a, b) => (books.get(b.slug) ?? 0) - (books.get(a.slug) ?? 0));

  console.log(`${authors.length} fiches auteur, ${suspects.length} suspecte(s) :\n`);
  for (const a of suspects) {
    console.log(`  ${a.slug} (${books.get(a.slug) ?? 0} livres) ${a.name}`);
    console.log(`      « ${(a.bio ?? "").replace(/\s+/g, " ").slice(0, 100)}… »`);
  }
  console.log(`\nLivres concernés : ${suspects.reduce((n, a) => n + (books.get(a.slug) ?? 0), 0)}`);
  const doubtful = authors.filter((a) => DOUBTFUL.includes(a.slug) && !add.has(a.slug));
  if (doubtful.length)
    console.log(`À vérifier à la main (non touché) : ${doubtful.map((a) => a.slug).join(", ")}`);

  if (flag("verify")) {
    // Homonymes : la bio cite le nom, mais ne vient d'aucun article reconnu comme sûr.
    const listed = new Set(suspects.map((a) => a.slug));
    const rest = authors.filter((a) => a.bio && !listed.has(a.slug));
    console.log(`\nContrôle Wikipédia de ${rest.length} autres bios (non modifiées) :`);
    for (const a of rest) {
      await new Promise((r) => setTimeout(r, 300));
      try {
        const p = await fetchAuthorProfile(a.name, a.birthYear);
        const start = (s: string) => s.replace(/\s+/g, " ").slice(0, 60);
        if (!p.bio) console.log(`  non confirmée : ${a.slug} (aucun article FR sûr)`);
        else if (start(p.bio) !== start(a.bio!)) console.log(`  différente : ${a.slug} → ${p.source?.title}`);
      } catch (e) {
        console.warn(`  ignoré : ${a.slug} (${e instanceof Error ? e.message : e})`);
      }
    }
  }

  if (!APPLY) {
    console.log("\nSimulation : rien n'a été écrit. Ajouter --apply pour vider ces fiches.");
    return;
  }
  if (!suspects.length) return;

  const backup = value("backup") ?? `author-bios-backup-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
  const saved: Saved[] = suspects.map(({ slug, bio, bioI18n, image }) => ({ slug, bio, bioI18n, image }));
  // « wx » : une sauvegarde existante n'est jamais écrasée
  await writeFile(backup, JSON.stringify(saved, null, 2), { flag: "wx" });
  console.log(`\nSauvegarde : ${backup}`);
  const res = await prisma.author.updateMany({
    where: { slug: { in: suspects.map((a) => a.slug) } },
    data: { bio: null, bioI18n: Prisma.DbNull, image: null },
  });
  console.log(`✓ ${res.count} fiche(s) vidée(s).`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
