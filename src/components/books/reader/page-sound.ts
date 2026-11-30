"use client";

/**
 * Bruit de page tournée, synthétisé dans le navigateur (Web Audio) : un souffle de
 * bruit filtré, bref et discret. Aucun fichier à télécharger, aucune question de droits.
 */

let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;

function getContext(): AudioContext | null {
  if (ctx) return ctx;
  const AC =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  try {
    ctx = new AC();
  } catch {
    return null;
  }
  return ctx;
}

/** À appeler lors d'un geste de l'utilisateur (clic) : débloque l'audio sur iOS / Safari. */
export function unlockPageSound() {
  const c = getContext();
  if (c && c.state === "suspended") c.resume().catch(() => {});
}

export function playPageSound() {
  const c = getContext();
  if (!c) return;
  if (c.state === "suspended") c.resume().catch(() => {});
  const dur = 0.34;
  if (!noise) {
    const len = Math.floor(c.sampleRate * dur);
    noise = c.createBuffer(1, len, c.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const t = i / len;
      // Montée rapide, frottement, puis retombée : le papier qui glisse et se pose
      const env = Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.2)), 1.6) * (1 - 0.55 * t);
      d[i] = (Math.random() * 2 - 1) * env * (0.55 + 0.45 * Math.random());
    }
  }
  const now = c.currentTime;
  const src = c.createBufferSource();
  src.buffer = noise;
  src.playbackRate.value = 0.85 + Math.random() * 0.3; // jamais deux fois le même son
  const hp = c.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 350;
  const bp = c.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = 0.8;
  bp.frequency.setValueAtTime(3200, now);
  bp.frequency.exponentialRampToValueAtTime(1100, now + dur);
  const gain = c.createGain();
  gain.gain.value = 0.22;
  src.connect(hp).connect(bp).connect(gain).connect(c.destination);
  src.start(now);
}
