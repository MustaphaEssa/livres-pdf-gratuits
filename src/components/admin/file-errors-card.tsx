"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { num } from "@/components/admin/stats-ui";
import type { DashboardStats, FileErrorRow } from "@/lib/stats-types";

const KIND: Record<FileErrorRow["kind"], string> = { download: "Téléchargement", read: "Lecture en ligne" };
const REASON: Record<FileErrorRow["reason"], string> = {
  missing: "fichier introuvable",
  source: "hébergeur en échec",
  corrupt: "fichier illisible",
};

/** Alerte du tableau de bord : n'apparaît que si des fichiers ont échoué. */
export function FileErrorsCard({ errors }: { errors: DashboardStats["fileErrors"] }) {
  const [solved, setSolved] = useState<string[]>([]);
  const [failed, setFailed] = useState(false);
  const rows = errors.rows.filter((r) => !solved.includes(r.id));
  const total = errors.total - (errors.rows.length - rows.length);
  if (total <= 0) return null;

  const solve = async (id: string) => {
    const res = await fetch(`/api/admin/erreurs/${id}`, { method: "DELETE" }).catch(() => null);
    setFailed(!res?.ok);
    if (res?.ok) setSolved((list) => [...list, id]);
  };

  return (
    <details className="group rounded-xl border border-red-200 bg-red-50">
      <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 px-4 py-3 text-sm font-semibold text-red-800 [&::-webkit-details-marker]:hidden">
        <TriangleAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
        {num(total)} {total > 1 ? "fichiers" : "fichier"} en échec
        <span className="ml-auto flex items-center gap-1 font-medium">
          <span className="group-open:hidden">Voir</span>
          <span className="hidden group-open:inline">Fermer</span>
          <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
        </span>
      </summary>
      <div className="px-4 pb-4">
      {failed && (
        <p role="alert" className="mt-2 text-sm text-red-700">
          Le signalement n&apos;a pas pu être retiré. Réessayez.
        </p>
      )}
      <ul className="divide-y divide-red-100 rounded-lg bg-white">
        {rows.map((r) => (
          <li key={r.id} className="flex flex-col gap-2 p-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <Link href={`/livre/${r.slug}`} className="block truncate text-sm font-medium text-slate-900 hover:underline">
                {r.title}
              </Link>
              <p className="text-xs text-slate-600">
                {KIND[r.kind]} : {REASON[r.reason]} · {num(r.count)} fois · dernière le{" "}
                {new Date(r.lastAt).toLocaleDateString("fr-FR")}
              </p>
            </div>
            <div className="flex shrink-0 gap-2">
              <Button asChild variant="outline" size="sm">
                <Link href={`/admin/livres/${r.bookId}/modifier`}>Modifier</Link>
              </Button>
              <Button variant="outline" size="sm" onClick={() => solve(r.id)}>
                Réglé
              </Button>
            </div>
          </li>
        ))}
      </ul>
      {total > rows.length && (
        <p className="mt-2 text-xs text-red-700">Les {num(rows.length)} plus récents sont affichés.</p>
      )}
      </div>
    </details>
  );
}
