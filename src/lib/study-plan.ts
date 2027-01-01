// Planning de lecture : des journées de longueur voisine, qui finissent toujours à la fin d'un chapitre.

export interface ReadingDay {
  /** Premier et dernier chapitre du jour (à partir de 0) */
  first: number;
  last: number;
  fromPage: number;
  toPage: number;
}

export interface StudyPlan {
  reading: ReadingDay[];
  /** Jours gardés à la fin pour réviser */
  revision: number;
}

const MAX_READING_DAYS = 14;

/** Nombre de pages à lire : tout le texte, ou seulement les chapitres choisis. */
export function pagesToRead(chapterPages: number[], lastPage: number, chapterEnds?: number[]): number {
  return chapterEnds ? chapterEnds.reduce((sum, end, i) => sum + end - chapterPages[i] + 1, 0) : lastPage - 1;
}

/**
 * `days` : nombre de jours avant l'examen (au moins 1).
 * `chapterEnds` : chapitres choisis, non contigus ; les journées se règlent alors sur leur seule longueur.
 */
export function buildStudyPlan(chapterPages: number[], lastPage: number, days: number, chapterEnds?: number[]): StudyPlan {
  if (chapterEnds) {
    let page = 1;
    const starts = chapterEnds.map((end, i) => {
      const start = page;
      page += end - chapterPages[i] + 1;
      return start;
    });
    const plan = buildStudyPlan(starts, page - 1, days);
    return {
      ...plan,
      reading: plan.reading.map((d) => ({ ...d, fromPage: chapterPages[d.first], toPage: chapterEnds[d.last] })),
    };
  }
  const revision = days >= 6 ? 3 : days >= 3 ? 1 : 0;
  const chapters = chapterPages.length;
  const count = Math.min(days - revision, MAX_READING_DAYS, chapters);
  const start = chapterPages[0];
  const reading: ReadingDay[] = [];
  let c = 0;
  for (let i = 0; i < count; i++) {
    const first = c;
    const goal = start + ((lastPage + 1 - start) * (i + 1)) / count;
    const max = chapters - (count - 1 - i); // au moins un chapitre pour chaque jour restant
    while (c < max && (c === first || (chapterPages[c + 1] ?? lastPage + 1) <= goal + 2)) c++;
    if (i === count - 1) c = chapters;
    reading.push({ first, last: c - 1, fromPage: chapterPages[first], toPage: chapterPages[c] ?? lastPage });
  }
  return { reading, revision };
}

export function toRoman(n: number): string {
  const table: [number, string][] = [
    [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
  ];
  let out = "";
  for (const [value, sign] of table) while (n >= value) { out += sign; n -= value; }
  return out;
}
