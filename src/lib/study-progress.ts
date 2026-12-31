// Avancement d'un parcours de révision : mêmes règles dans le navigateur et sur le serveur.
import type { StudyPath } from "@/content/study-paths";

export interface Saved {
  date: string | null;
  /** Chapitres lus et révisions faites : changer la date ne les efface pas */
  done: string[];
  parts: number[];
  best: number | null;
  /** Dernière modification par l'élève (0 : rien de fait) */
  at: number;
  /** Compte auquel cet avancement est rattaché (ordinateur partagé) */
  owner?: string;
}

export const EMPTY: Saved = { date: null, done: [], parts: [], best: null, at: 0 };

const hasWork = (s: Saved) => s.at > 0 || s.done.length > 0 || s.parts.length > 0 || s.best !== null;

export function percentDone(path: StudyPath, s: Pick<Saved, "done" | "parts" | "best">) {
  const chapters = s.done.filter((k) => /^c\d+$/.test(k)).length;
  return Math.round(
    (chapters / path.chapterPages.length) * 60 + (s.parts.length / path.parts.length) * 20 + ((s.best ?? 0) / path.quiz.length) * 20
  );
}

/**
 * Rapproche l'avancement du navigateur et celui du compte.
 * `push` : le compte doit être mis à jour avec le résultat.
 */
export function mergeProgress(local: Saved, remote: Saved | null, uid: string): { merged: Saved; push: boolean } {
  // Travail d'un autre compte sur le même navigateur : on ne le reprend pas
  const mine = local.owner && local.owner !== uid ? EMPTY : local;
  if (!remote) return { merged: { ...mine, owner: uid }, push: hasWork(mine) };
  if (mine.owner === uid || !hasWork(mine)) {
    return mine.at > remote.at
      ? { merged: { ...mine, owner: uid }, push: true }
      : { merged: { ...remote, owner: uid }, push: false };
  }
  // Travail fait sans compte : on garde tout
  return {
    merged: {
      date: mine.date ?? remote.date,
      done: [...new Set([...remote.done, ...mine.done])],
      parts: [...new Set([...remote.parts, ...mine.parts])],
      best: mine.best === null && remote.best === null ? null : Math.max(mine.best ?? 0, remote.best ?? 0),
      at: Math.max(mine.at, remote.at, 1),
      owner: uid,
    },
    push: true,
  };
}
