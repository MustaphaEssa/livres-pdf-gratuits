"use client";

import { useState, type ReactNode } from "react";

const STAGES = [
  ["", "Tous les niveaux"],
  ["college", "Collège"],
  ["lycee", "Lycée"],
  ["universite", "Université"],
] as const;

interface Item {
  key: string;
  country: string;
  stages: string[];
  card: ReactNode;
}

/** Filtre par pays et par niveau. Toutes les cartes sont dans la page : le filtre ne fait que les masquer. */
export default function StudyExplorer({ countries, items }: { countries: { name: string }[]; items: Item[] }) {
  const [country, setCountry] = useState(countries[0]?.name ?? "");
  const [stage, setStage] = useState("");
  const inCountry = items.filter((i) => i.country === country);
  const visible = (i: Item) => i.country === country && (!stage || i.stages.includes(stage));
  const count = items.filter(visible).length;

  return (
    <>
      <div className="chips" role="group" aria-label="Pays" style={{ marginBottom: 10 }}>
        {countries.map((c) => (
          <button
            key={c.name}
            type="button"
            className="chip"
            aria-pressed={country === c.name}
            onClick={() => {
              setCountry(c.name);
              setStage("");
            }}
          >
            {c.name}
          </button>
        ))}
      </div>
      <div className="chips" role="group" aria-label="Niveau" style={{ marginBottom: 20 }}>
        {STAGES.filter(([id]) => !id || inCountry.some((i) => i.stages.includes(id))).map(([id, label]) => (
          <button key={id} type="button" className="chip" aria-pressed={stage === id} onClick={() => setStage(id)}>
            {label}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {count} œuvres affichées
      </p>
      <ul className="list-grid bac-grid" style={{ listStyle: "none", padding: 0 }}>
        {items.map((i) => (
          <li key={i.key} hidden={!visible(i)} style={visible(i) ? { display: "grid" } : undefined}>
            {i.card}
          </li>
        ))}
      </ul>
    </>
  );
}
