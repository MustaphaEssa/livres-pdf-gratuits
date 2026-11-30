import type { MetadataRoute } from "next";

// Permet d'ajouter le site à l'écran d'accueil : il s'ouvre alors sans barre de navigateur.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Livre PDF Gratuit",
    short_name: "Livres PDF",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#faf6ef",
    theme_color: "#14213d",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
