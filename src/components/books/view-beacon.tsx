"use client";

import { useEffect } from "react";

/** Temps d'affichage avant de compter la vue. */
const DELAY_MS = 1000;

/** Compte la vue de la fiche une fois la page réellement affichée à l'écran. */
export function ViewBeacon({ slug }: { slug: string }) {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    const send = () => {
      document.removeEventListener("visibilitychange", schedule);
      const body = JSON.stringify({ slug, touch: navigator.maxTouchPoints > 1 });
      fetch("/api/mesure/vue", { method: "POST", body, keepalive: true }).catch(() => {});
    };
    // Onglet ouvert en arrière-plan : on attend que le lecteur l'affiche
    const schedule = () => {
      clearTimeout(timer);
      if (document.visibilityState === "visible") timer = setTimeout(send, DELAY_MS);
    };

    document.addEventListener("visibilitychange", schedule);
    schedule();
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [slug]);

  return null;
}
