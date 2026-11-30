"use client";

import { useCallback, useEffect, useRef } from "react";

const FIRST_PING = 10; // s de lecture avant de compter une séance (écarte les ouvertures par erreur)
const EVERY = 30; // puis un signal toutes les 30 s
const IDLE = 3 * 60 * 1000; // sans geste depuis 3 min : le temps ne compte plus

/**
 * Mesure d'audience du lecteur en ligne (API /api/lecture/ping) : temps de lecture
 * actif (onglet visible et lecteur utilisé récemment) et pages consultées.
 * Renvoie la fonction à appeler à chaque changement de page.
 */
export function useReadingBeacon(slug: string, locale: string) {
  const state = useRef({
    page: 0,
    total: 0,
    seen: new Set<number>(),
    newPages: 0,
    seconds: 0,
    read: 0, // temps actif depuis l'ouverture
    started: false,
    activeAt: 0,
  });

  useEffect(() => {
    const s = state.current;
    s.activeAt = Date.now();

    const flush = () => {
      if (!s.page || s.read < FIRST_PING) return;
      if (s.started && !s.seconds && !s.newPages) return;
      const body = JSON.stringify({
        slug,
        page: s.page,
        total: s.total,
        pages: s.newPages,
        seconds: s.seconds,
        locale,
        touch: navigator.maxTouchPoints > 1,
      });
      s.started = true;
      s.newPages = 0;
      s.seconds = 0;
      fetch("/api/lecture/ping", { method: "POST", body, keepalive: true, credentials: "same-origin" }).catch(() => {});
    };

    const tick = setInterval(() => {
      if (document.visibilityState !== "visible" || !s.page || Date.now() - s.activeAt > IDLE) return;
      s.seconds++;
      s.read++;
      if ((!s.started && s.read >= FIRST_PING) || s.seconds >= EVERY) flush();
    }, 1000);

    const touch = () => {
      s.activeAt = Date.now();
    };
    const onHide = () => {
      if (document.visibilityState === "hidden") flush();
      else touch();
    };
    const events = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart"] as const;
    events.forEach((e) => window.addEventListener(e, touch, { passive: true }));
    // « scroll » ne remonte pas : écoute en capture pour le défilement du lecteur
    window.addEventListener("scroll", touch, { passive: true, capture: true });
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", flush);

    return () => {
      flush();
      clearInterval(tick);
      events.forEach((e) => window.removeEventListener(e, touch));
      window.removeEventListener("scroll", touch, { capture: true });
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", flush);
    };
  }, [slug, locale]);

  return useCallback((page: number, total: number) => {
    const s = state.current;
    s.page = page;
    s.total = total;
    s.activeAt = Date.now();
    if (!s.seen.has(page)) {
      s.seen.add(page);
      s.newPages++;
    }
  }, []);
}
