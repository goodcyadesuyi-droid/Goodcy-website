import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Mamba FX Academy",
    short_name: "Mamba FX",
    description: "Learn trading skills with Mamba FX Academy.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#020604",
    theme_color: "#04140b",
    icons: [
      { src: "/mamba-fx-academy-logo.webp", sizes: "any", type: "image/webp", purpose: "any" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }
    ]
  };
}
