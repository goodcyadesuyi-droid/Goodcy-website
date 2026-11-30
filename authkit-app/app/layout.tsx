import type { Metadata } from "next";
import { AuthKitProvider } from "@workos-inc/authkit-nextjs/components";
import { ServiceWorkerRegister } from "./components/service-worker-register";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mambafxacademy.com"),
  title: {
    default: "Goodcy FX Trade | Professional Trading",
    template: "%s | Goodcy FX Trade",
  },
  description: "Goodcy FX Trade is a multi-asset trading workspace for market analysis, demo trading, portfolio monitoring and trading education.",
  applicationName: "Goodcy FX Trade",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://mambafxacademy.com",
    siteName: "Goodcy FX Trade",
    title: "Goodcy FX Trade | Professional Multi-Asset Trading",
    description: "A professional trading workspace for market analysis, demo trading and portfolio tools.",
  },
  robots: { index: true, follow: true },
  manifest: "/manifest.webmanifest",
  themeColor: "#04140b",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "Goodcy FX" },
  icons: { icon: "/mamba-fx-academy-logo.webp", apple: "/mamba-fx-academy-logo.webp" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-NG"><body><AuthKitProvider>{children}<ServiceWorkerRegister /></AuthKitProvider></body></html>;
}
