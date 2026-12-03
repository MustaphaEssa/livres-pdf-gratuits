"use client";

import Link from "next/link";
import { BookOpenText, CheckCircle2, Clock, FileText, Radio, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminShell } from "@/components/admin/admin-shell";
import { StatsChart } from "@/components/admin/stats-chart";
import { BarList, PeriodPicker, StatTile, duration, languageName, num, periodRange } from "@/components/admin/stats-ui";
import { usePeriodStats } from "@/components/admin/use-period-stats";
import { DEVICE_LABELS } from "@/lib/device";
import type { ReaderStats } from "@/lib/stats-types";
import { formatAuthorName } from "@/lib/utils";

const HEAD = "p-4 sm:p-6";
const BODY = "p-4 pt-0 sm:p-6 sm:pt-0";
const REFRESH = 30_000; // « en ce moment » reste à jour

const date = (iso: string) => new Date(iso).toLocaleDateString("fr-FR");
const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("fr-FR", { timeZone: "UTC" });

function ago(iso: string) {
  const minutes = Math.floor((Date.now() - new Date(iso).getTime()) / 60_000);
  return minutes < 1 ? "à l'instant" : `il y a ${minutes} min`;
}

export default function AdminReadersPage() {
  const { stats, days, setDays, loading, error } = usePeriodStats<ReaderStats>("/api/admin/lecteurs", REFRESH);
  const p = stats?.period;
  const value = (n?: number) => (n === undefined ? "…" : num(n));
  const waiting = <div className="py-8 text-center text-slate-500">Chargement…</div>;

  return (
    <AdminShell active="lecteurs">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Lecteurs</h1>
          <p className="text-slate-600">
            Lecture en ligne
            {stats && `, ${periodRange(stats.series)}`}
            {stats?.trackedSince ? ` (mesurée depuis le ${day(stats.trackedSince)})` : ""}
          </p>
        </div>
        <PeriodPicker days={days} onChange={setDays} />
      </div>

      {error && (
        <p role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          Impossible de charger les statistiques. Rechargez la page.
        </p>
      )}
      {stats && !stats.trackedSince && (
        <p className="mb-4 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-900">
          La mesure commence avec cette mise à jour. Une lecture compte à partir de 10 secondes passées dans le lecteur.
        </p>
      )}

      <div className={`transition-opacity ${loading && stats ? "opacity-60" : ""}`}>
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4 mb-6">
          <StatTile label="En ce moment" icon={<Radio className="h-4 w-4" />} value={value(stats?.now)} hint="5 dernières minutes" />
          <StatTile
            label="Lecteurs"
            icon={<Users className="h-4 w-4" />}
            value={value(p?.readers.total)}
            metric={p?.readers}
            hint={p ? `dont ${num(p.signedIn)} compte(s)` : undefined}
          />
          <StatTile
            label="Lectures"
            icon={<BookOpenText className="h-4 w-4" />}
            value={value(p?.reads.total)}
            metric={p?.reads}
            hint={p && p.reads.total > 0 ? `${Math.round((p.anonymousReads / p.reads.total) * 100)} % sans compte` : undefined}
          />
          <StatTile
            label="Temps moyen"
            icon={<Clock className="h-4 w-4" />}
            value={p ? (p.reads.total ? duration(p.seconds / p.reads.total) : "—") : "…"}
            hint={p ? `${duration(p.seconds)} au total` : undefined}
          />
          <StatTile
            label="Pages lues"
            icon={<FileText className="h-4 w-4" />}
            value={value(p?.pages)}
            hint={p && p.reads.total > 0 ? `${num(Math.round(p.pages / p.reads.total))} par lecture` : undefined}
          />
          <StatTile
            label="Fins de livre"
            icon={<CheckCircle2 className="h-4 w-4" />}
            value={value(p?.finished)}
            hint="90 % du livre atteint"
          />
        </div>

        <Card className="mb-6">
          <CardHeader className={HEAD}>
            <CardTitle>Lectures par appareil</CardTitle>
          </CardHeader>
          <CardContent className={BODY}>
            {stats ? <StatsChart series={stats.series} unit="lectures" /> : waiting}
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {[
            { title: "Avancement atteint", note: "Position la plus loin dans le livre", items: stats?.progress },
            {
              title: "Langue du visiteur",
              note: "Langue de l'interface",
              items: stats?.languages.map((l) => ({ ...l, name: languageName(l.name) })),
            },
            { title: "Systèmes", note: "Lectures de la période", items: stats?.systems },
          ].map((block) => (
            <Card key={block.title} className="min-w-0">
              <CardHeader className={HEAD}>
                <CardTitle>{block.title}</CardTitle>
                <p className="text-xs text-slate-500">{block.note}</p>
              </CardHeader>
              <CardContent className={BODY}>{block.items ? <BarList items={block.items} /> : waiting}</CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <Card className="min-w-0">
            <CardHeader className={HEAD}>
              <CardTitle>Les plus lus</CardTitle>
            </CardHeader>
            <CardContent className={BODY}>
              {!stats ? (
                waiting
              ) : stats.topBooks.length === 0 ? (
                <p className="py-4 text-center text-sm text-slate-500">Aucune lecture sur cette période</p>
              ) : (
                <ol className="divide-y divide-slate-100">
                  {stats.topBooks.map((b, i) => (
                    <li key={b.id} className="flex gap-3 py-2.5 text-sm">
                      <span className="w-4 shrink-0 text-slate-400 tabular-nums">{i + 1}</span>
                      <div className="flex-1 min-w-0">
                        <Link href={`/livre/${b.slug}`} className="block truncate font-medium text-slate-900 hover:underline">
                          {b.title}
                        </Link>
                        <div className="truncate text-xs text-slate-500">{formatAuthorName(b.author)}</div>
                        <div className="text-xs text-slate-500">
                          {duration(b.seconds)}
                          {b.avgProgress !== null && ` · ${Math.round(b.avgProgress)} % atteint en moyenne`}
                        </div>
                      </div>
                      <span className="shrink-0 tabular-nums font-medium text-slate-900">{num(b.reads)}</span>
                    </li>
                  ))}
                </ol>
              )}
            </CardContent>
          </Card>

          <Card className="min-w-0">
            <CardHeader className={HEAD}>
              <CardTitle>En train de lire</CardTitle>
            </CardHeader>
            <CardContent className={BODY}>
              {!stats ? (
                waiting
              ) : stats.live.length === 0 ? (
                <p className="py-4 text-center text-sm text-slate-500">Personne dans le lecteur en ce moment</p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {stats.live.map((r) => (
                    <li key={r.id} className="py-2.5 text-sm">
                      <Link href={`/livre/${r.slug}`} className="block truncate font-medium text-slate-900 hover:underline">
                        {r.title}
                      </Link>
                      <div className="text-xs text-slate-500">
                        Page {num(r.page)}
                        {r.total > 0 && ` sur ${num(r.total)}`} · {DEVICE_LABELS[r.device]} · {ago(r.lastSeenAt)}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader className={HEAD}>
          <CardTitle>Lecteurs avec un compte</CardTitle>
          <p className="text-xs text-slate-500">
            Actifs sur la période, 50 au plus (lectures enregistrées dans leur compte)
          </p>
        </CardHeader>
        <CardContent className={BODY}>
          {!stats ? (
            waiting
          ) : stats.accounts.length === 0 ? (
            <p className="py-4 text-center text-sm text-slate-500">Aucun compte n&apos;a lu sur cette période</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {stats.accounts.map((a) => (
                <li key={a.id} className="grid gap-1 py-3 text-sm md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto] md:gap-4">
                  <div className="min-w-0">
                    <div className="truncate font-medium text-slate-900">{a.name}</div>
                    <div className="truncate text-xs text-slate-500">{a.email}</div>
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-slate-700">{a.lastBook}</div>
                    <div className="text-xs text-slate-500">
                      Page {num(a.lastPage)}
                      {a.lastTotal > 0 && ` sur ${num(a.lastTotal)}`} · {date(a.lastReadAt)}
                    </div>
                  </div>
                  <div className="text-xs text-slate-600 md:text-right">
                    {num(a.inProgress)} en cours · {num(a.finished)} terminé(s)
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </AdminShell>
  );
}
