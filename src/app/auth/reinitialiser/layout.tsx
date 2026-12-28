import type { Metadata } from "next";

// La page est un composant client : ses métadonnées se déclarent ici.
export const metadata: Metadata = { robots: { index: false } };

export default function NoIndexLayout({ children }: { children: React.ReactNode }) {
  return children;
}
