"use client";

import { num } from "@/components/admin/stats-ui";
import type { DashboardStats } from "@/lib/stats-types";

const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("fr-FR", { timeZone: "UTC" });

function Figures({ items }: { items: { label: string; n: number; note: string }[] }) {
  return (
    <dl className="grid grid-cols-3 gap-3">
      {items.map((item) => (
        <div key={item.label}>
          {/* Hauteur de deux lignes : les chiffres restent alignés entre colonnes */}
          <dt className="min-h-8 text-xs text-slate-500">{item.label}</dt>
          <dd className="text-2xl font-bold text-slate-900">{num(item.n)}</dd>
          <dd className="text-xs text-slate-500">{item.note}</dd>
        </div>
      ))}
    </dl>
  );
}

const since = (iso: string | null) =>
  iso ? `Mesuré depuis le ${day(iso)}.` : "La mesure commence avec cette mise à jour.";

export function BannerStats({ banner }: { banner: DashboardStats["banner"] }) {
  const rate = (n: number) => (banner.shown ? `${Math.round((n / banner.shown) * 100)} % des affichages` : "\u00a0");
  return (
    <>
      {!banner.enabled && (
        <p className="mb-4 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Le bandeau est désactivé : il faut <code>NEXT_PUBLIC_ANDROID_APP_LIVE=1</code> dans le fichier .env du
          serveur, puis redéployer.
        </p>
      )}
      <Figures
        items={[
          { label: "Affichages", n: banner.shown, note: "un par visite" },
          { label: "Clics « Installer »", n: banner.install, note: rate(banner.install) },
          { label: "« Plus tard »", n: banner.dismiss, note: rate(banner.dismiss) },
        ]}
      />
      <p className="mt-4 text-xs text-slate-500">
        {since(banner.since)} Un clic n&apos;est pas une installation : celles-ci se lisent dans la Google Play Console.
      </p>
    </>
  );
}

export function HomeScreenStats({ data }: { data: DashboardStats["homeScreen"] }) {
  return (
    <>
      <Figures
        items={[
          { label: "Ouvertures sur iOS", n: data.iosOpens, note: "depuis l'icône" },
          { label: "Ouvertures sur Android", n: data.androidOpens, note: "depuis l'icône" },
          {
            label: "Conseil affiché (iOS)",
            n: data.hintShown,
            note: `${num(data.hintDismissed)} fermeture(s)`,
          },
        ]}
      />
      <p className="mt-4 text-xs text-slate-500">
        {since(data.since)} Une ouverture par visite ; l&apos;ajout de l&apos;icône lui-même n&apos;est pas détectable
        sur iPhone.
      </p>
    </>
  );
}
