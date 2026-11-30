"use client";

import { useState } from "react";
import Link from "next/link";
import { useI18n } from "@/components/i18n-provider";
import { BookOpen, BookOpenText, Download, Eye, FileText, Plus, Star, UserPlus, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminShell } from "@/components/admin/admin-shell";
import { StatsChart } from "@/components/admin/stats-chart";
import {
  BarList,
  DeviceBreakdown,
  MobileBreakdown,
  PeriodPicker,
  Segmented,
  StatTile,
  languageName,
  num,
} from "@/components/admin/stats-ui";
import { usePeriodStats } from "@/components/admin/use-period-stats";
import { BannerStats, HomeScreenStats } from "@/components/admin/install-stats";
import { FileErrorsCard } from "@/components/admin/file-errors-card";
import type { DashboardStats } from "@/lib/stats-types";
import { formatAuthorName } from "@/lib/utils";

const METRICS = [
  { value: "views", label: "Vues", unit: "vues" },
  { value: "reads", label: "Lectures", unit: "lectures" },
  { value: "downloads", label: "Téléch.", unit: "téléchargements" },
] as const;

type MetricKey = (typeof METRICS)[number]["value"];

const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("fr-FR", { timeZone: "UTC" });

const HEAD = "p-4 sm:p-6";
const BODY = "p-4 pt-0 sm:p-6 sm:pt-0";

export default function AdminDashboard() {
  const { t } = useI18n();
  const { stats, days, setDays, loading, error } = usePeriodStats<DashboardStats>("/api/admin/stats");
  const [metric, setMetric] = useState<MetricKey>("downloads");

  const books = stats?.recentBooks ?? [];
  const p = stats?.period;
  const value = (n?: number) => (n === undefined ? "…" : num(n));
  const current = METRICS.find((m) => m.value === metric)!;
  const since = metric === "downloads" ? null : stats?.trackedSince[metric];
  const waiting = <div className="py-8 text-center text-slate-500">{t.admin.loading}</div>;

  return (
    <AdminShell active="dashboard">
      {/* Titre */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t.admin.dashboard}</h1>
          <p className="text-slate-600">Audience du site et de l&apos;application</p>
        </div>
        <PeriodPicker days={days} onChange={setDays} />
      </div>

      {error && (
        <p role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          Impossible de charger les statistiques. Rechargez la page.
        </p>
      )}

      {stats && <FileErrorsCard errors={stats.fileErrors} />}

      <div className={`transition-opacity ${loading && stats ? "opacity-60" : ""}`}>
        {/* Chiffres de la période */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4 mb-4 [&>:last-child]:col-span-2 md:[&>:last-child]:col-span-1">
          <StatTile label="Vues de fiches" icon={<Eye className="h-4 w-4" />} value={value(p?.views.total)} metric={p?.views} />
          <StatTile label="Lectures en ligne" icon={<BookOpenText className="h-4 w-4" />} value={value(p?.reads.total)} metric={p?.reads} />
          <StatTile label="Lecteurs" icon={<Users className="h-4 w-4" />} value={value(p?.readers.total)} metric={p?.readers} hint="uniques par jour" />
          <StatTile label={t.admin.downloads} icon={<Download className="h-4 w-4" />} value={value(p?.downloads.total)} metric={p?.downloads} />
          <StatTile label="Nouveaux comptes" icon={<UserPlus className="h-4 w-4" />} value={value(p?.newUsers.total)} metric={p?.newUsers} />
        </div>

        {/* Totaux depuis l'origine */}
        <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-6 rounded-xl bg-white border border-slate-200 p-4">
          {[
            { label: t.admin.totalBooks, n: stats?.books, href: "/admin/livres" },
            { label: t.admin.users, n: stats?.users, href: "/admin/utilisateurs" },
            { label: t.admin.blogPosts, n: stats?.posts, href: "/admin/blog" },
            { label: "Vues au total", n: stats?.viewsTotal, href: "/admin/livres?sort=views" },
            { label: "Téléch. au total", n: stats?.downloadsTotal, href: "/admin/livres?sort=downloads" },
          ].map((item) => (
            <div key={item.label}>
              <dt className="text-xs text-slate-500">{item.label}</dt>
              <dd className="text-lg font-semibold text-slate-900">
                <Link href={item.href} className="block py-0.5 hover:underline">
                  {value(item.n)}
                </Link>
              </dd>
            </div>
          ))}
        </dl>

        {/* Évolution par appareil */}
        <Card className="mb-6">
          <CardHeader className={`${HEAD} flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 space-y-0`}>
            <CardTitle>Évolution par appareil</CardTitle>
            <Segmented label="Mesure" value={metric} onChange={setMetric} options={[...METRICS]} />
          </CardHeader>
          <CardContent className={BODY}>
            {!stats ? waiting : <StatsChart series={stats.series[metric]} unit={current.unit} />}
            {stats && metric !== "downloads" && (
              <p className="mt-3 text-xs text-slate-500">
                {since
                  ? `Mesuré depuis le ${day(since)}.`
                  : "La mesure commence avec cette mise à jour : les chiffres apparaîtront au fil des visites."}
              </p>
            )}
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <Card className="min-w-0">
            <CardHeader className={HEAD}>
              <CardTitle>Application, mobile, tablette, ordinateur</CardTitle>
            </CardHeader>
            <CardContent className={BODY}>
              {!stats ? (
                waiting
              ) : (
                <>
                  <DeviceBreakdown
                    rows={[
                      { label: "Vues", series: stats.series.views },
                      { label: "Lectures", series: stats.series.reads },
                      { label: "Téléch.", series: stats.series.downloads },
                    ]}
                  />
                  <p className="mt-4 text-xs text-slate-500">
                    L&apos;application ne signale pas encore les lectures. Un iPad récent peut être compté comme
                    ordinateur (vues et téléchargements).
                  </p>
                </>
              )}
            </CardContent>
          </Card>

          <Card className="min-w-0">
            <CardHeader className={HEAD}>
              <CardTitle>Mobile : Android et iOS</CardTitle>
              <p className="text-xs text-slate-500">Téléphones, tablettes et application</p>
            </CardHeader>
            <CardContent className={BODY}>
              {!stats ? (
                waiting
              ) : (
                <>
                  <MobileBreakdown rows={stats.mobile.rows} />
                  <p className="mt-4 text-xs text-slate-500">
                    {stats.mobile.viewsSince
                      ? `Vues du site détaillées par système depuis le ${day(stats.mobile.viewsSince)}.`
                      : "Le détail des vues du site par système commence avec cette mise à jour."}{" "}
                    Un iPad récent peut être compté comme ordinateur (vues et téléchargements).
                  </p>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <Card className="min-w-0">
            <CardHeader className={HEAD}>
              <CardTitle>Bandeau « Installer l&apos;app Android »</CardTitle>
              <p className="text-xs text-slate-500">Visiteurs du site sous Android</p>
            </CardHeader>
            <CardContent className={BODY}>
              {!stats ? waiting : <BannerStats banner={stats.banner} />}
            </CardContent>
          </Card>

          <Card className="min-w-0">
            <CardHeader className={HEAD}>
              <CardTitle>Écran d&apos;accueil</CardTitle>
              <p className="text-xs text-slate-500">Le site installé comme une application</p>
            </CardHeader>
            <CardContent className={BODY}>
              {!stats ? waiting : <HomeScreenStats data={stats.homeScreen} />}
            </CardContent>
          </Card>
        </div>

        <Card className="min-w-0 mb-6">
          <CardHeader className={HEAD}>
            <CardTitle>Les plus téléchargés</CardTitle>
          </CardHeader>
          <CardContent className={BODY}>
            {!stats ? (
              waiting
            ) : stats.topBooks.length === 0 ? (
              <div className="text-center py-8 text-slate-500">Aucun téléchargement sur cette période</div>
            ) : (
              <ol className="space-y-3">
                {stats.topBooks.map((b, i) => (
                  <li key={b.id}>
                    <div className="flex items-baseline gap-2 text-sm">
                      <span className="w-4 text-slate-400 tabular-nums">{i + 1}</span>
                      <Link
                        href={`/livre/${b.slug}`}
                        className="flex-1 min-w-0 truncate py-0.5 font-medium text-slate-900 hover:underline"
                        title={`${b.title} — ${formatAuthorName(b.author)}`}
                      >
                        {b.title}
                      </Link>
                      <span className="tabular-nums text-slate-600">{num(b.count)}</span>
                    </div>
                    <div className="ml-6 mt-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#2a4d8f]"
                        style={{ width: `${(b.count / stats.topBooks[0].count) * 100}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </CardContent>
        </Card>

        {/* Profil des téléchargements */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {[
            { title: "Systèmes", items: stats?.systems },
            { title: "Navigateurs", items: stats?.browsers },
            { title: "Langues des livres", items: stats?.languages.map((l) => ({ ...l, name: languageName(l.name) })) },
          ].map((block) => (
            <Card key={block.title} className="min-w-0">
              <CardHeader className={HEAD}>
                <CardTitle>{block.title}</CardTitle>
                <p className="text-xs text-slate-500">Téléchargements de la période</p>
              </CardHeader>
              <CardContent className={BODY}>{block.items ? <BarList items={block.items} /> : waiting}</CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Livres récents & avis récents */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <Card className="min-w-0">
          <CardHeader className={`${HEAD} flex flex-row items-center justify-between space-y-0`}>
            <CardTitle>{t.admin.recentBooks}</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href="/admin/livres">{t.admin.seeAll}</Link>
            </Button>
          </CardHeader>
          <CardContent className={BODY}>
            <div className="space-y-3">
              {!stats ? (
                waiting
              ) : books.length === 0 ? (
                <div className="text-center py-4 text-slate-500">{t.admin.noBooks}</div>
              ) : (
                books.map((book) => (
                  <div key={book.id} className="flex items-center justify-between gap-3 p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="hidden sm:flex w-10 h-10 shrink-0 bg-slate-200 rounded items-center justify-center">
                        <BookOpen className="h-5 w-5 text-slate-400" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-medium text-slate-900 truncate">{book.title}</h4>
                        <p className="text-sm text-slate-500 truncate">{formatAuthorName(book.author)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <span
                        className={`px-2 py-1 text-xs rounded ${
                          book.isPublished ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {book.isPublished ? t.admin.published : t.admin.draft}
                      </span>
                      <Link
                        href={`/livre/${book.slug}`}
                        className="p-2 hover:bg-slate-200 rounded"
                        title={t.admin.view}
                        aria-label={`${t.admin.view} : ${book.title}`}
                      >
                        <Eye className="h-4 w-4 text-slate-400" />
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader className={`${HEAD} flex flex-row items-center justify-between space-y-0`}>
            <CardTitle>
              Avis récents
              {stats && stats.pendingReviews > 0 && (
                <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
                  {num(stats.pendingReviews)} à modérer
                </span>
              )}
            </CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href="/admin/avis">{t.admin.seeAll}</Link>
            </Button>
          </CardHeader>
          <CardContent className={BODY}>
            <div className="space-y-3">
              {!stats ? (
                waiting
              ) : stats.recentReviews.length === 0 ? (
                <div className="text-center py-4 text-slate-500">Aucun avis pour le moment</div>
              ) : (
                stats.recentReviews.map((review) => (
                  <div key={review.id} className="p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="min-w-0">
                        <h4 className="font-medium text-slate-900 line-clamp-2">{review.bookTitle}</h4>
                        <p className="text-sm text-slate-500">{review.name}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-0.5" aria-label={`${review.rating} sur 5`} role="img">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-4 w-4 ${star <= review.rating ? "fill-amber-500 text-amber-500" : "text-slate-300"}`}
                          />
                        ))}
                      </div>
                    </div>
                    {review.comment && <p className="text-sm text-slate-600 line-clamp-2">{review.comment}</p>}
                    <p className="text-xs text-slate-400 mt-2">{new Date(review.createdAt).toLocaleDateString("fr-FR")}</p>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions rapides */}
      <Card>
        <CardHeader className={HEAD}>
          <CardTitle>Actions rapides</CardTitle>
        </CardHeader>
        <CardContent className={BODY}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {[
              { href: "/admin/livres/ajouter", label: "Ajouter un livre", Icon: Plus },
              { href: "/admin/blog/nouveau", label: "Nouvel article", Icon: FileText },
              { href: "/admin/categories", label: "Catégories", Icon: BookOpen },
              { href: "/admin/parametres", label: "Paramètres", Icon: Star },
            ].map(({ href, label, Icon }) => (
              <Button key={href} asChild variant="outline" className="w-full h-20 flex flex-col gap-2">
                <Link href={href}>
                  <Icon className="h-5 w-5" />
                  <span className="text-sm">{label}</span>
                </Link>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </AdminShell>
  );
}
