"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { DEVICE_LABELS, type Device } from "@/lib/device";
import type { SeriesPoint } from "@/lib/stats-types";

// Couleur fixe par appareil (jeu vérifié : distinct pour les daltoniens sur fond blanc).
// « Inconnu » reste gris et n'apparaît que s'il contient des données.
export const DEVICE_COLORS: Record<Device, string> = {
  desktop: "#2a4d8f",
  mobile: "#e8920a",
  tablet: "#0f9f7f",
  app: "#a855c7",
  other: "#94a3b8",
};

export const STACK: Device[] = ["desktop", "mobile", "tablet", "app", "other"];

export const pointTotal = (p: SeriesPoint) => p.desktop + p.mobile + p.tablet + p.app + p.other;

const num = (n: number) => n.toLocaleString("fr-FR");

// Graduation « ronde » de l'axe vertical, en nombres entiers
function niceMax(max: number): { top: number; step: number } {
  if (max <= 4) return { top: 4, step: 1 };
  const raw = max / 4;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const step = Math.ceil([1, 2, 2.5, 5, 10].map((m) => m * pow).find((s) => s >= raw) ?? raw);
  return { top: Math.ceil(max / step) * step, step };
}

const fmtDay = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("fr-FR", { timeZone: "UTC", ...opts });

type Bar = SeriesPoint & { end: string };

// Regroupe par semaine quand les barres journalières deviendraient trop fines
function bucket(series: SeriesPoint[], weekly: boolean): Bar[] {
  if (!weekly) return series.map((p) => ({ ...p, end: p.date }));
  const out: Bar[] = [];
  // Découpage depuis la fin : la dernière semaine est toujours complète
  for (let end = series.length; end > 0; end -= 7) {
    const chunk = series.slice(Math.max(0, end - 7), end);
    const sum = { date: chunk[0].date, end: chunk[chunk.length - 1].date } as Bar;
    for (const d of STACK) sum[d] = chunk.reduce((s, p) => s + p[d], 0);
    out.unshift(sum);
  }
  return out;
}

/**
 * Barres jour par jour (ou semaine par semaine) : empilées par appareil, ou d'une seule
 * couleur avec le seul total quand `single` est vrai.
 */
export function StatsChart({ series, unit, single }: { series: SeriesPoint[]; unit: string; single?: boolean }) {
  const [active, setActive] = useState<number | null>(null);
  const [width, setWidth] = useState(600);
  const plotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = plotRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Au moins ~5 px par barre
  const weekly = series.length > 90 || series.length * 5 > width;
  const points = useMemo(() => bucket(series, weekly), [series, weekly]);
  const { top, step } = niceMax(Math.max(0, ...points.map(pointTotal)));
  const ticks = Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step).reverse();
  const shown = STACK.filter((d) => d !== "other" || series.some((p) => p.other > 0));

  // Étiquettes de dates : autant que la largeur le permet, la dernière toujours visible
  const labelEvery = Math.max(1, Math.ceil(points.length / Math.max(2, Math.floor(width / 70))));
  const labelled = points.map((_, i) => i).filter((i) => (points.length - 1 - i) % labelEvery === 0);

  const current = active !== null ? points[active] : null;
  const gap = points.length > 45 ? "gap-px" : "gap-0.5";

  return (
    <div>
      <div className="flex gap-2">
        {/* Axe vertical (16 px de plus que le tracé : chaque valeur est centrée sur sa ligne) */}
        <div className="flex flex-col justify-between h-52 sm:h-60 -my-2 text-[11px] leading-4 text-slate-500 text-right min-w-6 shrink-0 tabular-nums">
          {ticks.map((t) => (
            <span key={t}>{num(t)}</span>
          ))}
        </div>

        <div ref={plotRef} className="relative flex-1 min-w-0 h-48 sm:h-56" onMouseLeave={() => setActive(null)}>
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
            {ticks.map((t) => (
              <div key={t} className={`border-t ${t === 0 ? "border-slate-300" : "border-slate-100"}`} />
            ))}
          </div>

          <div className={`absolute inset-0 flex items-end ${gap}`}>
            {points.map((p, i) => {
              const total = pointTotal(p);
              return (
                // Toute la colonne répond au survol et au toucher, pas seulement la barre
                <button
                  type="button"
                  key={p.date}
                  className="flex-1 min-w-0 h-full flex flex-col justify-end items-center cursor-default"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-label={`${fmtDay(p.date, { day: "numeric", month: "long" })} : ${num(total)} ${unit}`}
                >
                  <div
                    className="w-full max-w-6 flex flex-col-reverse gap-px rounded-t overflow-hidden transition-opacity"
                    style={{
                      height: `${(total / top) * 100}%`,
                      opacity: active === null || active === i ? 1 : 0.45,
                    }}
                  >
                    {single ? (
                      <div className="flex-1" style={{ background: DEVICE_COLORS.desktop }} />
                    ) : (
                      shown.map((d) =>
                        p[d] > 0 ? (
                          <div key={d} className="min-h-0" style={{ flex: `${p[d]} 1 0%`, background: DEVICE_COLORS[d] }} />
                        ) : null
                      )
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {current && active !== null && (
            <div
              className="absolute top-0 z-10 pointer-events-none rounded-lg bg-white shadow-lg ring-1 ring-slate-200 px-3 py-2 text-xs w-44"
              style={
                (active + 0.5) / points.length > 0.5
                  ? { right: `calc(${100 - (active / points.length) * 100}% + 4px)` }
                  : { left: `calc(${((active + 1) / points.length) * 100}% + 4px)` }
              }
            >
              <div className="font-medium text-slate-900 mb-1">
                {current.date !== current.end
                  ? `${fmtDay(current.date, { day: "numeric", month: "short" })} – ${fmtDay(current.end, { day: "numeric", month: "short", year: "numeric" })}`
                  : fmtDay(current.date, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}
              </div>
              {!single && shown.map((d) => (
                <div key={d} className="flex items-center gap-2 text-slate-600">
                  <span className="w-2 h-2 rounded-sm shrink-0" style={{ background: DEVICE_COLORS[d] }} />
                  {DEVICE_LABELS[d]}
                  <span className="ml-auto font-medium tabular-nums">{num(current[d])}</span>
                </div>
              ))}
              {single ? (
                <div className="text-slate-900">
                  <span className="font-semibold tabular-nums">{num(pointTotal(current))}</span> {unit}
                </div>
              ) : (
                <div className="flex justify-between border-t border-slate-200 mt-1 pt-1 font-medium text-slate-900">
                  Total <span className="tabular-nums">{num(pointTotal(current))}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Axe horizontal */}
      <div className="flex gap-2 mt-1.5" aria-hidden="true">
        <div className="min-w-6 shrink-0 invisible h-0 overflow-hidden text-[11px]">{num(top)}</div>
        <div className="relative flex-1 h-4">
          {labelled.map((i) => {
            const center = ((i + 0.5) / points.length) * 100;
            // Les étiquettes des extrémités restent dans le graphique
            const edge = center < 8 ? "0%" : center > 92 ? "-100%" : "-50%";
            return (
              <span
                key={points[i].date}
                className="absolute text-[11px] text-slate-500 whitespace-nowrap"
                style={{ left: edge === "0%" ? 0 : edge === "-100%" ? "100%" : `${center}%`, transform: `translateX(${edge})` }}
              >
                {fmtDay(points[i].date, { day: "numeric", month: "short" })}
              </span>
            );
          })}
        </div>
      </div>

      {/* Légende */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-xs text-slate-600">
        {!single && shown.map((d) => (
          <span key={d} className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm" style={{ background: DEVICE_COLORS[d] }} /> {DEVICE_LABELS[d]}
          </span>
        ))}
        {weekly && <span className="ml-auto text-slate-500">Par semaine</span>}
      </div>
    </div>
  );
}
