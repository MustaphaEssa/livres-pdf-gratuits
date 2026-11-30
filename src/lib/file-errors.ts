import prisma from "@/lib/db";

export type FileErrorKind = "download" | "read";
export type FileErrorReason = "missing" | "source" | "corrupt";

/** Note qu'un fichier de livre a échoué (une ligne par livre et par usage). N'échoue jamais. */
export async function reportFileError(bookId: string, kind: FileErrorKind, reason: FileErrorReason): Promise<void> {
  try {
    await prisma.fileError.upsert({
      where: { bookId_kind: { bookId, kind } },
      create: { bookId, kind, reason },
      update: { reason, count: { increment: 1 }, lastAt: new Date() },
    });
  } catch (e) {
    console.error("reportFileError:", e);
  }
}
