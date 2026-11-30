"use client";

import { useEffect } from "react";

/** Screen Wake Lock API disponible (Chrome, Edge, Safari 16.4+, Firefox 126+). */
export function wakeLockSupported() {
  return typeof navigator !== "undefined" && "wakeLock" in navigator;
}

/**
 * Garde l'écran allumé tant que `enabled` est vrai. Le navigateur libère le verrou
 * quand l'onglet est masqué : on le reprend au retour sur l'onglet.
 */
export function useWakeLock(enabled: boolean) {
  useEffect(() => {
    if (!enabled || !wakeLockSupported()) return;
    let lock: WakeLockSentinel | null = null;
    let active = true;
    const acquire = async () => {
      if (document.visibilityState !== "visible" || (lock && !lock.released)) return;
      try {
        const l = await navigator.wakeLock.request("screen");
        if (active) lock = l;
        else l.release().catch(() => {});
      } catch {
        /* refusé (économie d'énergie, onglet masqué…) : on réessaiera au retour */
      }
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") acquire();
    };
    acquire();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      active = false;
      document.removeEventListener("visibilitychange", onVisible);
      lock?.release().catch(() => {});
    };
  }, [enabled]);
}
