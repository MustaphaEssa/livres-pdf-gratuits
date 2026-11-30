// Statistiques d'audience (côté serveur) : enregistrement et mise en forme.
import { createHash } from "crypto";
import prisma from "@/lib/db";
import { DEVICES, type Device } from "@/lib/device";
import type { DeviceCounts, SeriesPoint, Share } from "@/lib/stats-types";

const DAY = 24 * 60 * 60 * 1000;
const PERIODS = [7, 30, 90, 365];

/** Jour courant à minuit UTC. */
export function utcToday(): Date {
  const d = new Date();
  d.setUTCHours(0, 0, 0, 0);
  return d;
}

export const isoDay = (d: Date) => d.toISOString().slice(0, 10);

/** Période demandée (?days=) : début de la période (jour courant inclus) et de la précédente. */
export function periodFrom(request: Request) {
  const param = Number(new URL(request.url).searchParams.get("days"));
  const days = PERIODS.includes(param) ? param : 30;
  const from = new Date(utcToday().getTime() - (days - 1) * DAY);
  const prevFrom = new Date(from.getTime() - days * DAY);
  return { days, from, prevFrom };
}

export const emptyCounts = (): DeviceCounts => ({ desktop: 0, mobile: 0, tablet: 0, app: 0, other: 0 });

/** Série complète jour par jour (jours sans donnée = 0), ventilée par appareil. */
export function buildSeries(
  from: Date,
  days: number,
  rows: { day: string; device: string; count: number }[]
): SeriesPoint[] {
  const byDay = new Map<string, DeviceCounts>();
  for (const r of rows) {
    const counts = byDay.get(r.day) ?? emptyCounts();
    const device = (DEVICES as readonly string[]).includes(r.device) ? (r.device as Device) : "other";
    counts[device] += r.count;
    byDay.set(r.day, counts);
  }
  return Array.from({ length: days }, (_, i) => {
    const date = isoDay(new Date(from.getTime() + i * DAY));
    return { date, ...(byDay.get(date) ?? emptyCounts()) };
  });
}

export const seriesTotal = (series: SeriesPoint[]) =>
  series.reduce((s, p) => s + p.desktop + p.mobile + p.tablet + p.app + p.other, 0);

/** Totaux par libellé, du plus grand au plus petit ; au-delà de `max`, regroupés en « Autres ». */
export function toShares(rows: { name: string; count: number }[], max = 6): Share[] {
  const totals = new Map<string, number>();
  for (const r of rows) totals.set(r.name, (totals.get(r.name) ?? 0) + r.count);
  const sorted = [...totals]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
  if (sorted.length <= max) return sorted;
  const rest = sorted.slice(max - 1).reduce((s, r) => s + r.count, 0);
  return [...sorted.slice(0, max - 1), { name: "Autres", count: rest }];
}

/** Ajoute une vue de fiche livre au compteur du jour. N'échoue jamais. */
export async function recordView(device: Device): Promise<void> {
  const key = { day: utcToday(), metric: "view", device };
  try {
    await prisma.dailyStat.upsert({
      where: { day_metric_device: key },
      create: { ...key, count: 1 },
      update: { count: { increment: 1 } },
    });
  } catch (e) {
    console.error("recordView error:", e);
  }
}

/**
 * Empreinte anonyme d'un lecteur, différente chaque jour : permet de compter les
 * lecteurs d'une journée sans cookie ni adresse IP en base.
 */
export function visitorHash(day: Date, ip: string, userAgent: string): string {
  return createHash("sha256")
    .update(`${process.env.AUTH_SECRET ?? ""}|${day.toISOString().slice(0, 10)}|${ip}|${userAgent}`)
    .digest("hex")
    .slice(0, 32);
}
