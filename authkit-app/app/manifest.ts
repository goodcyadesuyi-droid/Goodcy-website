import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Goodcy FX Trade",
    short_name: "Goodcy FX",
    description: "Professional multi-asset trading, market analysis and demo practice.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#020604",
    theme_color: "#071426",
    icons: [
      { src: "/mamba-fx-academy-logo.webp", sizes: "any", type: "image/webp", purpose: "any" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }
    ]
  };
}
