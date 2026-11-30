"use client";

import { useEffect, useState } from "react";

/** Charge une API de statistiques pour la période choisie ; `refreshMs` la rafraîchit. */
export function usePeriodStats<T>(url: string, refreshMs?: number) {
  const [stats, setStats] = useState<T | null>(null);
  const [days, setDays] = useState(30);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const load = () =>
      fetch(`${url}?days=${days}`, { cache: "no-store" })
        .then((r) => (r.ok ? (r.json() as Promise<T>) : Promise.reject(new Error(String(r.status)))))
        .then((data) => {
          if (cancelled) return;
          setStats(data);
          setError(false);
        })
        .catch((e) => {
          console.error("Erreur de chargement des statistiques :", e);
          if (!cancelled) setError(true);
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    setLoading(true);
    load();
    const timer = refreshMs
      ? setInterval(() => document.visibilityState === "visible" && load(), refreshMs)
      : undefined;
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [url, days, refreshMs]);

  return { stats, days, setDays, loading, error };
}
