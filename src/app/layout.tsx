import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Loader } from "@/components/Loader";
import { SiteFX } from "@/components/SiteFX";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { site } from "@/data/site";

const anton = localFont({ src: "../../public/fonts/anton.ttf", variable: "--font-display", weight: "400", display: "swap", preload: true });
const montserrat = localFont({ src: "../../public/fonts/montserrat.ttf", variable: "--font-body", weight: "100 900", display: "swap", preload: true });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["400", "500"], display: "swap" });

const title = "KORATEX | Tecnología para construir";
const description = "Morteros secos, adhesivos, estucos, pinturas e impermeabilizantes hechos en Venezuela. Calidad comprobada y respaldo técnico. Cotiza por WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | KORATEX" },
  description,
  applicationName: "KORATEX",
  category: "Construcción y materiales",
  keywords: ["KORATEX", "mortero seco", "mortero adhesivo C2", "friso pre listo", "estuco", "carateo", "pintura Koracolor", "impermeabilizante", "materiales de construcción", "Venezuela"],
  creator: site.legalName,
  publisher: site.legalName,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: {
    type: "website",
    url: site.url,
    locale: "es_VE",
    siteName: "KORATEX",
    title,
    description,
    images: [{ url: `${site.url}/og-koratex.jpg`, secureUrl: `${site.url}/og-koratex.jpg`, width: 1200, height: 630, type: "image/jpeg", alt: "KORATEX · Tecnología para construir. Línea de morteros, estucos, pinturas e impermeabilizantes." }],
  },
  twitter: { card: "summary_large_image", title, description, images: [`${site.url}/og-koratex.jpg`] },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1e1e1e",
  colorScheme: "light",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "KORATEX",
  legalName: site.legalName,
  url: site.url,
  logo: `${site.url}/icon.png`,
  slogan: site.slogan,
  sameAs: [site.instagram],
  contactPoint: [{ "@type": "ContactPoint", telephone: "+58-414-330-6733", contactType: "sales", areaServed: "VE", availableLanguage: "es" }],
};

// Skip the intro on repeat visits before first paint (no flash).
const introScript = `try{if(sessionStorage.getItem("k-intro"))document.documentElement.classList.add("intro-done")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-VE" className={`${anton.variable} ${montserrat.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body id="top">
        <a className="skip" href="#contenido">Saltar al contenido</a>
        <Loader />
        <SiteHeader />
        {children}
        <SiteFooter />
        <FloatingWhatsApp />
        <SiteFX />
      </body>
    </html>
  );
}
