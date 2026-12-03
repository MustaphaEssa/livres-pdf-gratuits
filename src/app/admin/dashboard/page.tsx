"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { useI18n } from "@/components/i18n-provider";
import { ChevronDown, ChevronRight, Info, Star, TrendingDown, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminShell } from "@/components/admin/admin-shell";
import { StatsChart, STACK, pointTotal } from "@/components/admin/stats-chart";
import { BarList, MobileBreakdown, PeriodPicker, languageName, num, periodRange } from "@/components/admin/stats-ui";
import { usePeriodStats } from "@/components/admin/use-period-stats";
import { BannerStats, HomeScreenStats } from "@/components/admin/install-stats";
import { FileErrorsCard } from "@/components/admin/file-errors-card";
import { DEVICE_LABELS } from "@/lib/device";
import type { DashboardStats, Metric, SeriesPoint } from "@/lib/stats-types";
import { formatAuthorName } from "@/lib/utils";

const METRICS = [
  { key: "views", label: "Vues de fiches", short: "Vues", unit: "vues" },
  { key: "reads", label: "Lectures en ligne", short: "Lectures", unit: "lectures" },
  { key: "downloads", label: "Téléchargements", short: "Téléch.", unit: "téléchargements" },
] as const;

type MetricKey = (typeof METRICS)[number]["key"];

const PERIOD_LABELS: Record<number, string> = {
  7: "7 derniers jours",
  30: "30 derniers jours",
  90: "90 derniers jours",
  365: "12 derniers mois",
};

const shortDay = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("fr-FR", { timeZone: "UTC", day: "numeric", month: "short" });

const HEAD = "p-4 sm:p-6";
const BODY = "p-4 pt-0 sm:p-6 sm:pt-0";

/** Totaux par appareil sur la période, du plus grand au plus petit. */
const byDevice = (series: SeriesPoint[]) =>
  STACK.map((d) => ({ name: DEVICE_LABELS[d], count: series.reduce((s, p) => s + p[d], 0) }))
    .filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count);

/** Grand chiffre cliquable : il choisit la mesure affichée dessous. */
function MetricButton({
  label,
  short,
  metric,
  selected,
  note,
  extra,
  onSelect,
}: {
  label: string;
  short: string;
  metric?: Metric;
  selected: boolean;
  /** Historique plus court que la période */
  note: string | null;
  extra?: string;
  onSelect: () => void;
}) {
  const change =
    metric && metric.previous !== null && metric.previous > 0
      ? Math.round(((metric.total - metric.previous) / metric.previous) * 100) || 0 // jamais « -0 »
      : null;
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`flex min-w-0 flex-col items-start rounded-xl border bg-white p-3 text-left transition-colors sm:p-5 ${
        selected ? "border-[#2a4d8f] ring-2 ring-[#2a4d8f]" : "border-slate-200 hover:border-slate-400"
      }`}
    >
      <span className="text-xs text-slate-600 sm:text-sm">
        <span className="sm:hidden">{short}</span>
        <span className="hidden sm:inline">{label}</span>
      </span>
      <span className="mt-1 text-2xl font-bold text-slate-900 sm:text-4xl">{metric ? num(metric.total) : "…"}</span>
      {change !== null && (
        <span
          className={`mt-1 inline-flex items-center gap-1 text-xs font-medium ${change >= 0 ? "text-green-700" : "text-red-700"}`}
          title={`Période précédente : ${num(metric!.previous!)}`}
        >
          {change >= 0 ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
          {change >= 0 ? "+" : ""}
          {num(change)} %
        </span>
      )}
      {extra && <span className="mt-1 text-xs text-slate-500">{extra}</span>}
      {note && <span className="mt-1 text-xs font-medium text-amber-800">{note}</span>}
    </button>
  );
}

/** Détail replié par défaut. */
function Fold({ title, hint, children }: { title: string; hint: string; children: ReactNode }) {
  return (
    <details className="group rounded-xl border border-slate-200 bg-white">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0">
          <span className="block font-semibold text-slate-900">{title}</span>
          <span className="block text-xs text-slate-500">{hint}</span>
        </span>
        <ChevronDown
          className="h-5 w-5 shrink-0 text-slate-500 transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="border-t border-slate-100 p-4">{children}</div>
    </details>
  );
}

const COLUMNS = [
  { key: "today", label: "Auj.", days: 1 },
  { key: "d7", label: "7 j", days: 7 },
  { key: "d30", label: "30 j", days: 30 },
  { key: "d90", label: "90 j", days: 90 },
  { key: "d365", label: "1 an", days: 365 },
  { key: "all", label: "Tout", days: 0 },
] as const;

/** Toutes les périodes côte à côte : montre pourquoi deux périodes peuvent donner le même total. */
function Comparison({ stats }: { stats: DashboardStats }) {
  return (
    <section aria-labelledby="comparison" className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
      <h2 id="comparison" className="font-semibold text-slate-900">
        Comparer les périodes
      </h2>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full text-right text-xs tabular-nums sm:text-sm">
          <thead>
            <tr className="text-slate-500">
              <th scope="col">
                <span className="sr-only">Mesure</span>
              </th>
              {COLUMNS.map((c) => (
                <th
                  key={c.key}
                  scope="col"
                  className={`px-1 py-1 font-medium sm:px-2 ${c.days === stats.days ? "bg-blue-50 text-slate-900" : ""}`}
                >
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {METRICS.map((m) => (
              <tr key={m.key} className="border-t border-slate-100">
                <th scope="row" className="py-1.5 pr-1 text-left font-normal text-slate-700">
                  <span className="sm:hidden">{m.short}</span>
                  <span className="hidden sm:inline">{m.label}</span>
                </th>
                {COLUMNS.map((c) => (
                  <td
                    key={c.key}
                    className={`px-1 py-1.5 text-slate-900 sm:px-2 ${c.days === stats.days ? "bg-blue-50 font-semibold" : ""}`}
                  >
                    {num(stats.comparison[m.key][c.key])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-slate-500">
        Début des mesures :{" "}
        {METRICS.map((m) => {
          const since = stats.trackedSince[m.key];
          return `${m.label.toLowerCase()} ${since ? shortDay(since) : "aucune donnée"}`;
        }).join(" · ")}
        . Les jours sont comptés en heure UTC.
      </p>
    </section>
  );
}

/** Le détail des trois mesures, du jour le plus récent au plus ancien (jours vides masqués). */
function DailyTable({ stats }: { stats: DashboardStats }) {
  const rows = stats.series.views
    .map((p, i) => ({ date: p.date, counts: METRICS.map((m) => pointTotal(stats.series[m.key][i])) }))
    .filter((r) => r.counts.some((c) => c > 0))
    .reverse();
  if (rows.length === 0) return <p className="py-4 text-center text-sm text-slate-500">Rien sur cette période</p>;
  return (
    <div className="max-h-96 overflow-auto">
      <table className="w-full text-right text-sm tabular-nums">
        <thead className="sticky top-0 bg-white text-xs text-slate-500">
          <tr>
            <th scope="col" className="py-1 text-left font-medium">
              Jour
            </th>
            {METRICS.map((m) => (
              <th key={m.key} scope="col" className="py-1 pl-2 font-medium">
                {m.short}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.date} className="border-t border-slate-100">
              <th scope="row" className="py-1 text-left font-normal text-slate-700">
                {shortDay(r.date)}
              </th>
              {r.counts.map((c, i) => (
                <td key={METRICS[i].key} className="py-1 pl-2 text-slate-900">
                  {num(c)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot className="sticky bottom-0 bg-white font-semibold text-slate-900">
          <tr className="border-t border-slate-300">
            <th scope="row" className="py-1 text-left">
              Total
            </th>
            {METRICS.map((m) => (
              <td key={m.key} className="py-1 pl-2">
                {num(stats.period[m.key].total)}
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default function AdminDashboard() {
  const { t } = useI18n();
  const { stats, days, setDays, loading, error } = usePeriodStats<DashboardStats>("/api/admin/stats");
  const [metric, setMetric] = useState<MetricKey>("downloads");

  const current = METRICS.find((m) => m.key === metric)!;
  // Premier jour de la période affichée (les séries couvrent toute la période)
  const start = stats?.series.views[0]?.date;
  const notes = METRICS.map(({ key }) => {
    if (!stats || !start) return null;
    const since = stats.trackedSince[key];
    if (!since) return "Pas encore de données";
    return since > start ? `Depuis le ${shortDay(since)}` : null;
  });
  const waiting = <div className="py-8 text-center text-slate-500">{t.admin.loading}</div>;
  const devices = stats ? byDevice(stats.series[metric]) : [];
  const topBooks = stats?.topBooks.slice(0, 5) ?? [];
  const empty = stats ? stats.series[metric].every((p) => pointTotal(p) === 0) : false;

  return (
    <AdminShell active="dashboard">
      <div className="mx-auto max-w-5xl space-y-4 sm:space-y-6">
        {/* Titre et période */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{t.admin.dashboard}</h1>
            <p className="text-slate-600">
              {PERIOD_LABELS[days]}
              {stats && `, ${periodRange(stats.series.views)}`}
            </p>
          </div>
          <PeriodPicker days={days} onChange={setDays} />
        </div>

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
            Impossible de charger les statistiques. Rechargez la page.
          </p>
        )}

        {/* À traiter : n'apparaît que s'il y a quelque chose à faire */}
        {stats && <FileErrorsCard errors={stats.fileErrors} />}
        {stats && stats.pendingReviews > 0 && (
          <Link
            href="/admin/avis"
            className="flex min-h-12 items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900 hover:bg-amber-100"
          >
            <Star className="h-5 w-5 shrink-0" aria-hidden="true" />
            {num(stats.pendingReviews)} avis à modérer
            <ChevronRight className="ml-auto h-4 w-4" aria-hidden="true" />
          </Link>
        )}

        <div className={`space-y-4 transition-opacity sm:space-y-6 ${loading && stats ? "opacity-60" : ""}`}>
          {/* Les trois chiffres : toucher l'un d'eux change le graphique et les appareils */}
          <div>
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              {METRICS.map((m, i) => (
                <MetricButton
                  key={m.key}
                  label={m.label}
                  short={m.short}
                  metric={stats?.period[m.key]}
                  selected={metric === m.key}
                  note={notes[i]}
                  extra={
                    m.key === "reads" && stats
                      ? `${num(stats.period.readers.total)} ${stats.period.readers.total > 1 ? "lecteurs" : "lecteur"}`
                      : undefined
                  }
                  onSelect={() => setMetric(m.key)}
                />
              ))}
            </div>
            {notes.some(Boolean) && (
              <p className="mt-3 flex gap-2 text-xs text-slate-600">
                <Info className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                Un chiffre marqué « depuis le… » a un historique plus court que la période : il ne change pas quand
                vous l&apos;allongez.
              </p>
            )}
          </div>

          {stats && <Comparison stats={stats} />}

          <Card className="min-w-0">
            <CardHeader className={HEAD}>
              <CardTitle>{current.label} par jour</CardTitle>
            </CardHeader>
            <CardContent className={BODY}>
              {!stats ? (
                waiting
              ) : empty ? (
                <p className="py-8 text-center text-sm text-slate-500">Rien sur cette période</p>
              ) : (
                <StatsChart series={stats.series[metric]} unit={current.unit} single />
              )}
              {metric === "downloads" && stats?.downloadFilter.since && (
                <p className="mt-3 text-xs text-slate-600">
                  Filtre anti-robots actif depuis le {shortDay(stats.downloadFilter.since)} :{" "}
                  {num(stats.downloadFilter.ignored)} demande(s) sans clic sur le site écartée(s) sur la période.
                  {start && stats.downloadFilter.since > start && " Avant cette date, les chiffres incluent des robots."}
                </p>
              )}
            </CardContent>
          </Card>

          <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
            <Card className="min-w-0">
              <CardHeader className={HEAD}>
                <CardTitle>Par appareil</CardTitle>
                <p className="text-xs text-slate-500">{current.label}</p>
              </CardHeader>
              <CardContent className={BODY}>
                {!stats ? waiting : <BarList items={devices} />}
                {metric === "reads" && (
                  <p className="mt-4 text-xs text-slate-500">L&apos;application ne signale pas encore les lectures.</p>
                )}
              </CardContent>
            </Card>

            <Card className="min-w-0">
              <CardHeader className={HEAD}>
                <CardTitle>Les plus téléchargés</CardTitle>
                <p className="text-xs text-slate-500">5 premiers de la période</p>
              </CardHeader>
              <CardContent className={BODY}>
                {!stats ? (
                  waiting
                ) : topBooks.length === 0 ? (
                  <p className="py-4 text-center text-sm text-slate-500">Aucun téléchargement sur cette période</p>
                ) : (
                  <ol className="divide-y divide-slate-100">
                    {topBooks.map((b, i) => (
                      <li key={b.id} className="flex items-baseline gap-3 py-2 text-sm">
                        <span className="w-4 tabular-nums text-slate-500">{i + 1}</span>
                        <Link href={`/livre/${b.slug}`} className="min-w-0 flex-1 hover:underline">
                          <span className="block truncate font-medium text-slate-900">{b.title}</span>
                          <span className="block truncate text-xs text-slate-500">{formatAuthorName(b.author)}</span>
                        </Link>
                        <span className="tabular-nums font-medium text-slate-900">{num(b.count)}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Détails, repliés */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-slate-700">Plus de détails</h2>
            <Fold title="Chiffres jour par jour" hint="Le total en bas est celui affiché en haut">
              {!stats ? waiting : <DailyTable stats={stats} />}
            </Fold>
            <Fold title="Android et iOS" hint="Téléphones, tablettes et application">
              {!stats ? (
                waiting
              ) : (
                <>
                  <MobileBreakdown rows={stats.mobile.rows} />
                  <p className="mt-4 text-xs text-slate-500">
                    {stats.mobile.viewsSince
                      ? `Vues du site détaillées par système depuis le ${shortDay(stats.mobile.viewsSince)}.`
                      : "Le détail des vues du site par système n'a pas encore de données."}{" "}
                    Un iPad récent peut être compté comme ordinateur (vues et téléchargements).
                  </p>
                </>
              )}
            </Fold>
            <Fold title="Profil des téléchargements" hint="Systèmes, navigateurs et langues des livres">
              <div className="grid gap-6 md:grid-cols-3">
                {[
                  { title: "Systèmes", items: stats?.systems },
                  { title: "Navigateurs", items: stats?.browsers },
                  {
                    title: "Langues des livres",
                    items: stats?.languages.map((l) => ({ ...l, name: languageName(l.name) })),
                  },
                ].map((block) => (
                  <div key={block.title} className="min-w-0">
                    <h3 className="mb-3 text-sm font-semibold text-slate-900">{block.title}</h3>
                    {block.items ? <BarList items={block.items} /> : waiting}
                  </div>
                ))}
              </div>
            </Fold>
            <Fold title="Installation de l'application" hint="Bandeau Android et écran d'accueil">
              {!stats ? (
                waiting
              ) : (
                <div className="grid gap-8 lg:grid-cols-2">
                  <div className="min-w-0">
                    <h3 className="mb-3 text-sm font-semibold text-slate-900">Bandeau « Installer l&apos;app Android »</h3>
                    <BannerStats banner={stats.banner} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="mb-3 text-sm font-semibold text-slate-900">Site ajouté à l&apos;écran d&apos;accueil</h3>
                    <HomeScreenStats data={stats.homeScreen} />
                  </div>
                </div>
              )}
            </Fold>
          </div>
        </div>

        {/* Totaux depuis l'origine */}
        <section aria-labelledby="totals">
          <h2 id="totals" className="mb-3 text-sm font-semibold text-slate-700">
            Le site depuis le début
          </h2>
          <dl className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-5">
            {[
              { label: t.admin.totalBooks, n: stats?.books, href: "/admin/livres" },
              {
                label: t.admin.users,
                n: stats?.users,
                href: "/admin/utilisateurs",
                note: stats && stats.period.newUsers.total > 0 ? `+${num(stats.period.newUsers.total)} sur la période` : "",
              },
              { label: t.admin.blogPosts, n: stats?.posts, href: "/admin/blog" },
              { label: "Vues de fiches", n: stats?.viewsTotal, href: "/admin/livres?sort=views" },
              { label: "Téléchargements", n: stats?.downloadsTotal, href: "/admin/livres?sort=downloads" },
            ].map((item) => (
              <div key={item.label} className="min-w-0">
                <dt className="text-xs text-slate-500">{item.label}</dt>
                <dd className="text-lg font-semibold text-slate-900">
                  <Link href={item.href} className="block py-0.5 hover:underline">
                    {item.n === undefined ? "…" : num(item.n)}
                  </Link>
                </dd>
                {item.note && <dd className="text-xs text-slate-500">{item.note}</dd>}
              </div>
            ))}
          </dl>
        </section>
      </div>
    </AdminShell>
  );
}
