"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { AdminShell } from "@/components/admin/admin-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BOOK_LANGUAGES } from "@/lib/languages";
import { STATUS_FR, type SubmissionStatus } from "@/lib/submissions";

type Values = Record<string, string>;
interface Data {
  submission: {
    status: SubmissionStatus; type: string; rejectionReason: string | null; pdfFile: string | null;
    pdfSize: number | null; pageCount: number | null; createdAt: string; rightsConfirmedAt: string;
    ipAddress: string | null; userId: string | null; updatedAt: string;
    book: { id: string; slug: string } | null;
  } & Record<string, unknown>;
  categories: { slug: string; name: string }[];
  mailConfigured: boolean;
}

const FIELDS: [string, string][] = [
  ["title", "Titre"], ["authorName", "Auteur"], ["publisherName", "Éditeur"], ["authorEmail", "Email"],
  ["authorWebsite", "Site de l'auteur"], ["publishedYear", "Année"], ["externalUrl", "Lien externe (type « Lien »)"],
  ["purchaseUrl", "Lien d'achat"],
];

const inputClass = "w-full px-3 py-2 rounded-lg border border-slate-300 bg-white dark:bg-slate-800 dark:border-slate-700 disabled:opacity-60";

export default function AdminSubmissionPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [data, setData] = useState<Data | null>(null);
  const [values, setValues] = useState<Values>({});
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const url = `/api/admin/soumissions/${id}`;

  const load = useCallback(async () => {
    const res = await fetch(url);
    if (!res.ok) return setMessage({ ok: false, text: "Soumission introuvable" });
    const d: Data = await res.json();
    setData(d);
    setValues(
      Object.fromEntries(
        ["type", "description", "categorySlug", "language", ...FIELDS.map(([k]) => k)].map((k) => [k, String(d.submission[k] ?? "")])
      )
    );
    setReason(d.submission.rejectionReason ?? "");
  }, [url]);

  useEffect(() => { load(); }, [load]);

  const call = async (method: string, body?: unknown) => {
    setBusy(true);
    setMessage(null);
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    });
    const json = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) {
      setMessage({ ok: false, text: json.error ?? "Échec" });
      return false;
    }
    setMessage({ ok: true, text: json.mailed === false ? "Enregistré, mais l'email à l'auteur n'est pas parti." : "Enregistré." });
    return true;
  };

  const act = async (action: string) => {
    if (action === "publish" && !window.confirm("Publier ce livre dans la bibliothèque ?")) return;
    // Les corrections en cours sont enregistrées avant toute décision
    if (action !== "reject" && !(await call("PATCH", values))) return;
    if (await call("POST", { action, reason })) load();
  };

  const remove = async () => {
    if (!window.confirm("Supprimer définitivement cette soumission et ses fichiers ?")) return;
    if (await call("DELETE")) router.push("/admin/soumissions");
  };

  const s = data?.submission;
  const locked = !!s?.book;
  const set = (k: string) => (e: { target: { value: string } }) => setValues((v) => ({ ...v, [k]: e.target.value }));
  const file = `/api/soumissions/${id}/fichier`;

  return (
    <AdminShell active="soumissions">
      <Link href="/admin/soumissions" className="text-sm underline">← Toutes les soumissions</Link>
      {message && <p role="status" className={`mt-3 ${message.ok ? "text-green-700" : "text-red-600"}`}>{message.text}</p>}
      {!s ? (
        !message && <Loader2 className="h-6 w-6 animate-spin mt-6" />
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-3 my-4">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white" dir="auto">{values.title}</h1>
            <span className="px-3 py-1 rounded-full bg-slate-200 dark:bg-slate-700 text-sm font-semibold">{STATUS_FR[s.status]}</span>
          </div>
          {data && !data.mailConfigured && (
            <p className="mb-4 text-amber-700">SMTP non configuré : aucun email ne sera envoyé à l&apos;auteur.</p>
          )}

          <div className="grid gap-6 xl:grid-cols-[320px_1fr]">
            <div className="space-y-4">
              <Card>
                <CardContent className="p-4 space-y-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${file}?type=cover&v=${s.updatedAt}`} alt="Couverture" className="w-full max-w-[280px] rounded-lg" />
                  {s.pdfFile && (
                    <a className="block font-semibold underline" href={`${file}?type=pdf`} target="_blank" rel="noopener">
                      Ouvrir le PDF ({((s.pdfSize ?? 0) / 1048576).toFixed(1)} Mo, {s.pageCount} p.)
                    </a>
                  )}
                  {values.externalUrl && (
                    <a className="block underline break-all" href={values.externalUrl} target="_blank" rel="noopener noreferrer">{values.externalUrl}</a>
                  )}
                  <p className="text-xs text-slate-500">
                    Reçue le {new Date(s.createdAt).toLocaleString("fr-FR")}<br />
                    Droits attestés le {new Date(s.rightsConfirmedAt).toLocaleString("fr-FR")}<br />
                    IP {s.ipAddress ?? "—"} · {s.userId ? "compte connecté" : "sans compte (email non vérifié)"}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 space-y-3">
                  {s.book ? (
                    <>
                      <Link className="block underline font-semibold" href={`/livre/${s.book.slug}`} target="_blank">Voir la fiche publiée</Link>
                      <Link className="block underline" href={`/admin/livres/${s.book.id}/modifier`}>Modifier ou retirer le livre</Link>
                    </>
                  ) : (
                    <>
                      {s.status === "PUBLISHED" && (
                        <p className="text-sm text-amber-700">Le livre publié a été supprimé. Acceptez à nouveau la soumission pour pouvoir la republier.</p>
                      )}
                      <Button className="w-full" disabled={busy || s.status === "REJECTED" || s.status === "PUBLISHED"} onClick={() => act("publish")}>Publier dans la bibliothèque</Button>
                      <Button className="w-full" variant="outline" disabled={busy} onClick={() => act("approve")}>Accepter (publier plus tard)</Button>
                      <Button className="w-full" variant="outline" disabled={busy} onClick={() => act("review")}>Marquer « en examen »</Button>
                      <label className="block text-sm font-medium">
                        Commentaire de refus (envoyé à l&apos;auteur)
                        <textarea className={inputClass} rows={3} value={reason} onChange={(e) => setReason(e.target.value)} />
                      </label>
                      <Button className="w-full" variant="outline" disabled={busy || !reason.trim()} onClick={() => act("reject")}>Refuser</Button>
                    </>
                  )}
                  <Button className="w-full text-red-600" variant="ghost" disabled={busy} onClick={remove}>Supprimer la soumission</Button>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardContent className="p-4">
                <form
                  className="grid gap-4 md:grid-cols-2"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (await call("PATCH", values)) load();
                  }}
                >
                  {FIELDS.map(([key, label]) => (
                    <label key={key} className="text-sm font-medium">
                      {label}
                      <input className={inputClass} value={values[key] ?? ""} onChange={set(key)} disabled={locked} dir="auto" />
                    </label>
                  ))}
                  <label className="text-sm font-medium">
                    Type
                    <select className={inputClass} value={values.type ?? "PDF"} onChange={set("type")} disabled={locked}>
                      <option value="PDF">PDF gratuit</option>
                      <option value="LINK">Lien externe</option>
                    </select>
                  </label>
                  <label className="text-sm font-medium">
                    Catégorie
                    <select className={inputClass} value={values.categorySlug ?? ""} onChange={set("categorySlug")} disabled={locked}>
                      {data?.categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
                    </select>
                  </label>
                  <label className="text-sm font-medium">
                    Langue
                    <select className={inputClass} value={values.language ?? ""} onChange={set("language")} disabled={locked}>
                      {BOOK_LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
                    </select>
                  </label>
                  <label className="text-sm font-medium md:col-span-2">
                    Présentation
                    <textarea className={inputClass} rows={10} value={values.description ?? ""} onChange={set("description")} disabled={locked} dir="auto" />
                  </label>
                  {!locked && (
                    <div className="md:col-span-2">
                      <Button type="submit" variant="outline" disabled={busy}>Enregistrer les corrections</Button>
                    </div>
                  )}
                </form>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </AdminShell>
  );
}
