import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const siteDescription = "Materiales y soluciones para construir en Venezuela. Explora morteros, adhesivos, estucos, pinturas e impermeabilizantes KORATEX.";

export const metadata: Metadata = {
  metadataBase: new URL("https://koratex.vercel.app"),
  title: {
    default: "KORATEX | Tecnología para construir",
    template: "%s | KORATEX",
  },
  description: siteDescription,
  applicationName: "KORATEX",
  category: "Construcción y materiales",
  keywords: ["KORATEX", "mortero seco", "materiales de construcción", "Venezuela", "estuco", "mortero adhesivo", "friso", "pintura"],
  creator: "KORATEX Mortero Seco, C.A.",
  publisher: "KORATEX Mortero Seco, C.A.",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: {
    type: "website",
    locale: "es_VE",
    siteName: "KORATEX",
    title: "KORATEX | Tecnología para construir",
    description: siteDescription,
    images: [{ url: "/img/obra/hero-koratex.webp", width: 1800, height: 1000, alt: "Maestro aplicando mortero en una obra KORATEX" }],
  },
  twitter: { card: "summary_large_image", title: "KORATEX | Tecnología para construir", description: siteDescription, images: ["/img/obra/hero-koratex.webp"] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1e1e1e",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-VE">
      <head><link rel="preload" href="/fonts/anton.ttf" as="font" type="font/ttf" crossOrigin="anonymous" /><link rel="preload" href="/fonts/montserrat.ttf" as="font" type="font/ttf" crossOrigin="anonymous" /></head>
      <body><a className="skip" href="#contenido">Saltar al contenido</a><div className="site-frame"><div id="site"><SiteHeader />{children}<SiteFooter /></div></div></body>
    </html>
  );
}
