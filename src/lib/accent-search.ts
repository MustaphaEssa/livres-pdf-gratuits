import prisma from "@/lib/db";

const FROM = "àáâãäåçèéêëìíîïñòóôõöùúûüýÿ";
const TO = "aaaaaaceeeeiiiinooooouuuuyy";

/** « Le Père Goriot » → « le pere goriot » (mêmes remplacements que la requête SQL). */
export const foldAccents = (s: string) =>
  s.toLowerCase().replace(/œ/g, "oe").replace(/æ/g, "ae").normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC");

/**
 * Identifiants des livres dont le titre ou l'auteur contient la recherche sans tenir
 * compte des accents (« pere goriot » trouve « Le Père Goriot »). Sans extension
 * PostgreSQL : translate() suffit à la taille du catalogue.
 */
export async function accentInsensitiveIds(term: string): Promise<string[]> {
  const like = `%${foldAccents(term).replace(/[\\%_]/g, "\\$&")}%`;
  const rows = await prisma.$queryRaw<{ id: string }[]>`
    SELECT id FROM "Book"
    WHERE "isPublished" = true AND (
      translate(replace(replace(lower(normalize(title, NFC)), 'œ', 'oe'), 'æ', 'ae'), ${FROM}, ${TO}) LIKE ${like}
      OR translate(replace(replace(lower(normalize(author, NFC)), 'œ', 'oe'), 'æ', 'ae'), ${FROM}, ${TO}) LIKE ${like}
    )`;
  return rows.map((r) => r.id);
}
