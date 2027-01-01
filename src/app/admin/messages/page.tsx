"use client";

import { useEffect, useState } from "react";
import { Check, Loader2, Trash2, Undo2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { AdminShell } from "@/components/admin/admin-shell";

interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isHandled: boolean;
  createdAt: string;
}

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<Message[] | null>(null);

  useEffect(() => {
    fetch("/api/admin/messages")
      .then((res) => (res.ok ? res.json() : { messages: [] }))
      .then((data) => setMessages(data.messages))
      .catch(() => setMessages([]));
  }, []);

  const setHandled = async (id: string, isHandled: boolean) => {
    const res = await fetch(`/api/admin/messages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isHandled }),
    });
    if (res.ok) setMessages((prev) => prev!.map((m) => (m.id === id ? { ...m, isHandled } : m)));
  };

  const remove = async (id: string) => {
    if (!window.confirm("Supprimer définitivement ce message ?")) return;
    const res = await fetch(`/api/admin/messages/${id}`, { method: "DELETE" });
    if (res.ok) setMessages((prev) => prev!.filter((m) => m.id !== id));
  };

  return (
    <AdminShell active="messages">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Messages et réclamations</h1>

      {messages === null ? (
        <div className="flex items-center gap-2 text-slate-500 p-6">
          <Loader2 className="h-5 w-5 animate-spin" /> Chargement…
        </div>
      ) : messages.length === 0 ? (
        <Card>
          <CardContent className="p-6 text-slate-500">Aucun message.</CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {messages.map((m) => (
            <Card key={m.id} className={m.isHandled ? "opacity-60" : undefined}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-slate-900 dark:text-white break-words">{m.subject}</p>
                    <p className="text-sm text-slate-500 break-words">
                      {m.name} · <a href={`mailto:${m.email}`} className="text-amber-600 hover:underline">{m.email}</a> ·{" "}
                      {new Date(m.createdAt).toLocaleString("fr-FR")}
                    </p>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 whitespace-pre-wrap break-words">{m.message}</p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button
                      onClick={() => setHandled(m.id, !m.isHandled)}
                      title={m.isHandled ? "Remettre à traiter" : "Marquer comme traité"}
                      className="p-2 rounded-lg text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20"
                    >
                      {m.isHandled ? <Undo2 className="h-4 w-4" /> : <Check className="h-4 w-4" />}
                    </button>
                    <button
                      onClick={() => remove(m.id)}
                      title="Supprimer"
                      className="p-2 rounded-lg text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </AdminShell>
  );
}
