import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { JsonLd, localBusinessLd, websiteLd } from "@/lib/jsonld";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { CartProvider } from "@/components/shop/CartProvider";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { MobileDock } from "@/components/site/MobileDock";
import { themeScript } from "@/components/site/ThemeToggle";

const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Merat Home Services · Réparation iPhone, Samsung & consoles à Lomé",
    template: "%s · Merat Home Services",
  },
  description:
    "Réparation de téléphones, tablettes et consoles à Lomé : micro‑soudure, écran, batterie, coque, PS4, PS5, Xbox. Diagnostic offert. Boutique Merat Store : iPhone, Samsung, PlayStation et accessoires.",
  applicationName: site.name,
  keywords: [
    "réparation iPhone Lomé",
    "réparation téléphone Lomé",
    "micro-soudure Lomé",
    "changement écran iPhone Lomé",
    "réparation Samsung Lomé",
    "réparation PS4 Lomé",
    "réparation PS5",
    "réparation Xbox",
    "boutique Apple Lomé",
    "iPhone reconditionné Togo",
    "console PlayStation Lomé",
    "Merat Store",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  category: "Réparation électronique",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: site.name,
    title: "Merat Home Services · Réparation & boutique Apple à Lomé",
    description:
      "Micro‑soudure, écrans, batteries, consoles de jeux. Diagnostic offert, réparations garanties. Boutique iPhone, Samsung et gaming.",
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f2ee" },
    { media: "(prefers-color-scheme: dark)", color: "#111112" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={dmSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh overflow-x-clip">
        <JsonLd data={[localBusinessLd(), websiteLd()]} />
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Aller au contenu
        </a>
        <CartProvider>
          <SmoothScroll />
          <Header />
          <main id="contenu">{children}</main>
          <Footer />
          <MobileDock />
        </CartProvider>
      </body>
    </html>
  );
}
