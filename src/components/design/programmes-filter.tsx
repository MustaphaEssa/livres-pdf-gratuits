"use client";

import { useEffect, useState, type ReactNode } from "react";
import CountrySelect from "@/components/design/country-select";
import { fmt } from "@/i18n/format";

interface Programme {
  id: string;
  country: string;
  title: string;
  /** Nombre d'œuvres, annoncé aux lecteurs d'écran */
  works: number;
  section: ReactNode;
}

/**
 * Filtre de la page /preparer : un pays, puis un de ses programmes.
 * Toutes les listes restent dans la page (moteurs de recherche) : le filtre ne fait que les masquer.
 */
export default function ProgrammesFilter({
  programmes,
  countries,
  labels,
}: {
  programmes: Programme[];
  /** Pays dans l'ordre du menu */
  countries: string[];
  labels: { country: string; programmes: string; all: string; live: string };
}) {
  const [country, setCountry] = useState(programmes[0].country);
  const [only, setOnly] = useState("");
  const [arrival, setArrival] = useState("");
  const inCountry = programmes.filter((p) => p.country === country);
  const shown = inCountry.filter((p) => !only || p.id === only);
  const count = (list: Programme[]) => list.reduce((n, p) => n + p.works, 0);

  // Lien vers un programme précis (/preparer#maroc-1-bac, bouton de l'accueil) : ouvrir son pays
  useEffect(() => {
    const target = programmes.find((p) => p.id === window.location.hash.slice(1));
    if (!target) return;
    setCountry(target.country);
    setArrival(target.id);
    // À l'arrivée sur la page seulement
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // Une fois la liste affichée, descendre jusqu'à elle
  useEffect(() => {
    if (arrival) document.getElementById(arrival)?.scrollIntoView();
  }, [arrival]);

  return (
    <>
      <noscript>
        <style>{".programme-slot[hidden]{display:block!important}.programmes-filter{display:none!important}"}</style>
      </noscript>
      <div className="programmes-filter">
        <CountrySelect
          label={labels.country}
          countries={countries}
          value={country}
          onChange={(name) => {
            setCountry(name);
            setOnly("");
          }}
        />
        {inCountry.length > 1 && (
          <div className="chips" role="group" aria-label={labels.programmes}>
            {[{ id: "", title: labels.all }, ...inCountry].map((p) => (
              <button key={p.id} type="button" className="chip" aria-pressed={only === p.id} onClick={() => setOnly(p.id)}>
                {p.title}
              </button>
            ))}
          </div>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {fmt(labels.live, { shown: count(shown), total: count(inCountry), country })}
      </p>
      {programmes.map((p) => (
        <div key={p.id} className="programme-slot" hidden={!shown.includes(p)}>
          {p.section}
        </div>
      ))}
    </>
  );
}
