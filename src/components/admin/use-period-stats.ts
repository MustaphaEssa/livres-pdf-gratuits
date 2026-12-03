"use client";

import { useEffect, useState } from "react";

const KEY = "admin:days";

/** Charge une API de statistiques pour la période choisie ; `refreshMs` la rafraîchit. */
export function usePeriodStats<T>(url: string, refreshMs?: number) {
  const [stats, setStats] = useState<T | null>(null);
  // La période choisie est gardée d'une page à l'autre (null = pas encore relue)
  const [chosen, setChosen] = useState<number | null>(null);
  const days = chosen ?? 30;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const saved = Number(localStorage.getItem(KEY));
    setChosen([7, 30, 90, 365].includes(saved) ? saved : 30);
  }, []);

  const setDays = (value: number) => {
    localStorage.setItem(KEY, String(value));
    setChosen(value);
  };

  useEffect(() => {
    if (chosen === null) return;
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
  }, [url, days, chosen, refreshMs]);

  return { stats, days, setDays, loading, error };
}
