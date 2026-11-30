"use client";

import { Fragment, type ReactNode } from "react";
import { TrendingDown, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { DEVICE_LABELS } from "@/lib/device";
import type { Metric, SeriesPoint, Share } from "@/lib/stats-types";
import { DEVICE_COLORS, STACK } from "@/components/admin/stats-chart";

export const num = (n: number) => n.toLocaleString("fr-FR");

/** « 45 s », « 12 min », « 3 h 20 » */
export function duration(seconds: number): string {
  if (seconds < 60) return `${Math.round(seconds)} s`;
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} min`;
  const rest = minutes % 60;
  return `${num(Math.floor(minutes / 60))} h${rest ? ` ${String(rest).padStart(2, "0")}` : ""}`;
}

export function languageName(code: string): string {
  if (code.length > 3) return code; // « Autres »
  try {
    const name = new Intl.DisplayNames(["fr"], { type: "language" }).of(code);
    return name ? name.charAt(0).toUpperCase() + name.slice(1) : code;
  } catch {
    return "Inconnue";
  }
}

export function PeriodPicker({ days, onChange }: { days: number; onChange: (days: number) => void }) {
  return (
    <Segmented
      label="Période"
      value={days}
      onChange={onChange}
      options={[
        { value: 7, label: "7 j" },
        { value: 30, label: "30 j" },
        { value: 90, label: "90 j" },
        { value: 365, label: "1 an" },
      ]}
    />
  );
}

export function Segmented<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <div className="flex w-full sm:w-auto rounded-lg bg-slate-200/70 p-1" role="group" aria-label={label}>
      {options.map((opt) => (
        <button
          type="button"
          key={opt.value}
          onClick={() => onChange(opt.value)}
          aria-pressed={value === opt.value}
          className={`flex-1 sm:flex-none px-3 py-1.5 text-sm rounded-md whitespace-nowrap transition-colors ${
            value === opt.value ? "bg-white text-slate-900 shadow-sm font-medium" : "text-slate-600 hover:text-slate-900"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export function StatTile({
  label,
  icon,
  value,
  metric,
  hint,
}: {
  label: string;
  icon: ReactNode;
  value: string;
  metric?: Metric;
  hint?: string;
}) {
  const change =
    metric && metric.previous !== null && metric.previous > 0
      ? Math.round(((metric.total - metric.previous) / metric.previous) * 100) || 0 // jamais « -0 »
      : null;
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <span className="hidden sm:block shrink-0 text-slate-400" aria-hidden="true">
            {icon}
          </span>
          <span className="min-w-0 break-words hyphens-auto">{label}</span>
        </div>
        <div className="mt-1 text-2xl font-bold text-slate-900">{value}</div>
        {change !== null && (
          <div
            className={`mt-1 inline-flex items-center gap-1 text-xs font-medium ${change >= 0 ? "text-green-700" : "text-red-600"}`}
            title={`Période précédente : ${num(metric!.previous!)}`}
          >
            {change >= 0 ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
            {change >= 0 ? "+" : ""}
            {num(change)} %
          </div>
        )}
        {hint && <div className="mt-1 text-xs text-slate-500">{hint}</div>}
      </CardContent>
    </Card>
  );
}

/** Liste de valeurs avec barre proportionnelle (une seule teinte). */
export function BarList({ items, empty = "Aucune donnée sur cette période" }: { items: Share[]; empty?: string }) {
  const total = items.reduce((s, i) => s + i.count, 0);
  if (total === 0) return <p className="py-4 text-center text-sm text-slate-500">{empty}</p>;
  const max = Math.max(...items.map((i) => i.count));
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.name}>
          <div className="flex items-baseline gap-2 text-sm">
            <span className="flex-1 min-w-0 truncate text-slate-900">{item.name}</span>
            <span className="tabular-nums text-slate-900 font-medium">{num(item.count)}</span>
            <span className="w-10 text-right tabular-nums text-xs text-slate-500">
              {Math.round((item.count / total) * 100)} %
            </span>
          </div>
          <div className="mt-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
            <div className="h-full rounded-full bg-[#2a4d8f]" style={{ width: `${(item.count / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Répartition par appareil de plusieurs mesures : barre à 100 % puis le détail chiffré. */
export function DeviceBreakdown({ rows }: { rows: { label: string; series: SeriesPoint[] }[] }) {
  const data = rows.map(({ label, series }) => {
    const counts = Object.fromEntries(STACK.map((d) => [d, series.reduce((s, p) => s + p[d], 0)]));
    return { label, counts, total: STACK.reduce((s, d) => s + counts[d], 0) };
  });
  const shown = STACK.filter((d) => d !== "other" || data.some((r) => r.counts.other > 0));

  return (
    <div>
      <div className="space-y-3">
        {data.map((row) => (
          <div key={row.label}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-slate-700">{row.label}</span>
              <span className="tabular-nums text-slate-500">{num(row.total)}</span>
            </div>
            <div className="flex gap-0.5 h-3 rounded overflow-hidden bg-slate-100">
              {shown.map((d) =>
                row.counts[d] > 0 ? (
                  <div
                    key={d}
                    style={{ flex: `${row.counts[d]} 1 0%`, background: DEVICE_COLORS[d] }}
                    title={`${DEVICE_LABELS[d]} : ${num(row.counts[d])}`}
                  />
                ) : null
              )}
            </div>
          </div>
        ))}
      </div>

      <div
        className="mt-5 grid gap-x-3 gap-y-2 text-sm items-baseline"
        style={{ gridTemplateColumns: `minmax(0, 1fr) repeat(${data.length}, auto)` }}
        role="table"
      >
        <div className="contents" role="row">
          <span role="columnheader" className="text-xs text-slate-500">
            Appareil
          </span>
          {data.map((r) => (
            <span key={r.label} role="columnheader" className="text-xs text-slate-500 text-right">
              {r.label}
            </span>
          ))}
        </div>
        {shown.map((d) => (
          <Fragment key={d}>
            <div className="contents" role="row">
              <span role="rowheader" className="flex items-center gap-2 text-slate-900">
                <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: DEVICE_COLORS[d] }} />
                {DEVICE_LABELS[d]}
              </span>
              {data.map((r) => (
                <span key={r.label} role="cell" className="text-right tabular-nums text-slate-900">
                  {num(r.counts[d])}
                  <span className="block text-xs text-slate-500">
                    {r.total ? `${Math.round((r.counts[d] / r.total) * 100)} %` : "—"}
                  </span>
                </span>
              ))}
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
