import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteDescription = "Materiales y soluciones para construir en Venezuela. Explora morteros, adhesivos, estucos, pinturas e impermeabilizantes KORATEX.";

export const metadata: Metadata = {
  metadataBase: new URL("https://koratexmorteroseco.com"),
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
  alternates: { languages: { "es-VE": "/" } },
  icons: { icon: [{ url: "/icon.png", sizes: "64x64", type: "image/png" }], apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }] },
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
      <body>{children}</body>
    </html>
  );
}
