"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { AdminShell } from "@/components/admin/admin-shell";
import { Card, CardContent } from "@/components/ui/card";
import { STATUSES, STATUS_FR, type SubmissionStatus } from "@/lib/submissions";

interface Item {
  id: string; title: string; authorName: string; publisherName: string | null;
  authorEmail: string; status: SubmissionStatus; type: string; createdAt: string;
}
interface Person {
  email: string; name: string; publisher: string | null;
  total: number; published: number; account: boolean; blocked: boolean;
}

export default function AdminSubmissionsPage() {
  const [tab, setTab] = useState<"items" | "people">("items");
  const [status, setStatus] = useState("");
  const [q, setQ] = useState("");
  const [data, setData] = useState<{ items: Item[]; counts: Record<string, number>; people: Person[] } | null>(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(async () => {
    const res = await fetch(`/api/admin/soumissions?${new URLSearchParams({ status, q })}`);
    setFailed(!res.ok);
    if (res.ok) setData(await res.json());
  }, [status, q]);

  useEffect(() => {
    const timer = setTimeout(load, 250);
    return () => clearTimeout(timer);
  }, [load]);

  const toggleBlock = async (p: Person) => {
    if (!p.blocked && !window.confirm(`Refuser les prochaines soumissions de ${p.email} ?`)) return;
    await fetch("/api/admin/soumissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: p.email, blocked: !p.blocked }),
    });
    load();
  };

  const chip = (active: boolean) =>
    `px-4 py-2 text-sm rounded-lg ${active ? "bg-[#14213D] text-white" : "bg-white text-slate-700 border border-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700"}`;

  return (
    <AdminShell active="soumissions">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Soumissions de livres</h1>
        <div className="flex gap-2">
          <button className={chip(tab === "items")} onClick={() => setTab("items")}>Soumissions</button>
          <button className={chip(tab === "people")} onClick={() => setTab("people")}>Auteurs et éditeurs</button>
        </div>
      </div>

      {tab === "items" && (
        <>
          <div className="flex flex-wrap gap-2 mb-4">
            <button className={chip(status === "")} onClick={() => setStatus("")}>Toutes</button>
            {STATUSES.map((s) => (
              <button key={s} className={chip(status === s)} onClick={() => setStatus(s)}>
                {STATUS_FR[s]} ({data?.counts[s] ?? 0})
              </button>
            ))}
          </div>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Titre, auteur, email, éditeur…"
            aria-label="Rechercher"
            className="w-full max-w-md mb-4 px-3 py-2 rounded-lg border border-slate-300 bg-white dark:bg-slate-800 dark:border-slate-700"
          />
        </>
      )}

      <Card>
        <CardContent className="p-0 overflow-x-auto">
          {failed ? (
            <p className="p-6 text-red-600">Chargement impossible. Reconnectez-vous puis rechargez la page.</p>
          ) : !data ? (
            <Loader2 className="h-6 w-6 animate-spin m-6" />
          ) : tab === "items" ? (
            data.items.length === 0 ? (
              <p className="p-6 text-slate-500">Aucune soumission.</p>
            ) : (
              <table className="w-full text-sm">
                <thead className="text-left text-slate-500">
                  <tr><th className="p-3">Livre</th><th className="p-3">Auteur</th><th className="p-3">Type</th><th className="p-3">Reçue le</th><th className="p-3">Statut</th></tr>
                </thead>
                <tbody>
                  {data.items.map((s) => (
                    <tr key={s.id} className="border-t border-slate-200 dark:border-slate-700">
                      <td className="p-3"><Link className="font-semibold hover:underline" href={`/admin/soumissions/${s.id}`} dir="auto">{s.title}</Link></td>
                      <td className="p-3">{s.authorName}<div className="text-slate-500">{s.authorEmail}</div></td>
                      <td className="p-3">{s.type === "LINK" ? "Lien" : "PDF"}</td>
                      <td className="p-3">{new Date(s.createdAt).toLocaleDateString("fr-FR")}</td>
                      <td className="p-3">{STATUS_FR[s.status]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )
          ) : data.people.length === 0 ? (
            <p className="p-6 text-slate-500">Aucun auteur pour l&apos;instant.</p>
          ) : (
            <table className="w-full text-sm">
              <thead className="text-left text-slate-500">
                <tr><th className="p-3">Auteur</th><th className="p-3">Éditeur</th><th className="p-3">Envois</th><th className="p-3">Publiés</th><th className="p-3">Compte</th><th className="p-3" /></tr>
              </thead>
              <tbody>
                {data.people.map((p) => (
                  <tr key={p.email} className="border-t border-slate-200 dark:border-slate-700">
                    <td className="p-3">{p.name}<div className="text-slate-500">{p.email}</div></td>
                    <td className="p-3">{p.publisher ?? "—"}</td>
                    <td className="p-3">{p.total}</td>
                    <td className="p-3">{p.published}</td>
                    <td className="p-3">{p.account ? "Oui" : "Non"}</td>
                    <td className="p-3 text-right">
                      <button className="text-red-600 hover:underline" onClick={() => toggleBlock(p)}>{p.blocked ? "Débloquer" : "Bloquer"}</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
      {tab === "people" && (
        <p className="text-sm text-slate-500 mt-4">
          Photos et biographies des auteurs publiés : <Link href="/admin/auteurs" className="underline">page Auteurs</Link>.
        </p>
      )}
    </AdminShell>
  );
}
