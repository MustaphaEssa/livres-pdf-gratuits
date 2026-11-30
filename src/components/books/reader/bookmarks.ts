"use client";

import { useCallback, useState } from "react";
import { reportSaveError } from "./settings";

/** Marque-pages d'un livre, gardés dans ce navigateur (clé versionnée, par livre). */
const keyFor = (slug: string) => `reader:bookmarks:v1:${slug}`;

function read(slug: string): number[] {
  try {
    const raw = JSON.parse(localStorage.getItem(keyFor(slug)) || "[]");
    if (!Array.isArray(raw)) return [];
    return [...new Set(raw.filter((n): n is number => Number.isInteger(n) && n > 0))].sort((a, b) => a - b);
  } catch {
    return [];
  }
}

export function useBookmarks(slug: string | undefined) {
  const [list, setList] = useState<number[]>(() => (slug ? read(slug) : []));

  const toggle = useCallback(
    (page: number) => {
      setList((cur) => {
        const next = cur.includes(page) ? cur.filter((p) => p !== page) : [...cur, page].sort((a, b) => a - b);
        if (slug) {
          try {
            localStorage.setItem(keyFor(slug), JSON.stringify(next));
          } catch {
            reportSaveError(); // le marque-page vaut pour cette visite
          }
        }
        return next;
      });
    },
    [slug]
  );

  return { bookmarks: list, toggle };
}
