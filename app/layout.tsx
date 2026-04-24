import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider }       from "@/app/context/CartContext";
import { WishlistProvider }   from "@/app/context/WishlistContext";
import { ComparatorProvider } from "@/app/context/ComparatorContext";
import Navbar                 from "@/app/components/Navbar";
import Footer                 from "@/app/components/Footer";
import ScrollRevealInit       from "@/app/components/ScrollRevealInit";
import ScrollProgress         from "@/app/components/ScrollProgress";
import ComparatorBar          from "@/app/components/ComparatorBar";
import ClientOnlyComponents   from "@/app/components/ClientOnlyComponents";
import JsonLd                 from "@/app/components/JsonLd";
import LoadingScreen          from "@/app/components/LoadingScreen";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-sub",
  display: "swap",
  weight: ["300", "400", "600"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "La Parfumerie de Grasse",
  "url": "https://vpsdirect.fr",
  "logo": "https://vpsdirect.fr/favicon.svg",
  "description": "Parfums de grandes marques à -80%, fabriqués à Grasse",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "806, Avenue des Plans",
    "addressLocality": "Villeneuve-Loubet",
    "postalCode": "06270",
    "addressCountry": "FR",
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+33664045145",
    "email": "vpsdirect0@gmail.com",
    "contactType": "customer service",
    "availableLanguage": "French",
  },
};

export const metadata: Metadata = {
  title: {
    template: "%s | La Parfumerie de Grasse",
    default: "La Parfumerie de Grasse | Parfums de Grandes Marques à -80% — Grasse, France",
  },
  description:
    "Découvrez 70+ parfums inspirés des plus grandes maisons, fabriqués à Grasse. Flacon 100ml à 28€ TTC. Livraison gratuite dès 140€. Satisfait ou remboursé.",
  keywords: ["parfums inspirés", "parfums pas chers", "La Parfumerie de Grasse", "parfums Grasse", "28 euros", "100ml", "parfums grandes marques"],
  metadataBase: new URL("https://vpsdirect.fr"),
  alternates: { canonical: "/" },
  manifest: "/manifest.json",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: "/apple-touch-icon.svg",
  },
  openGraph: {
    title: "La Parfumerie de Grasse | Parfums de Grandes Marques à -80%",
    description: "70+ parfums inspirés · 100ml · 28€ · Fabriqués à Grasse · Livraison gratuite dès 5 flacons",
    locale: "fr_FR",
    type: "website",
    siteName: "La Parfumerie de Grasse",
    images: [{ url: "/hero.png", width: 1200, height: 630, alt: "La Parfumerie de Grasse — Parfums de luxe" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "La Parfumerie de Grasse | Parfums à -80%",
    description: "70+ parfums inspirés des grandes maisons · 28€ le 100ml",
    images: ["/hero.png"],
  },
  other: {
    "theme-color": "#C9A84C",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${playfair.variable} ${cormorant.variable} ${inter.variable}`}>
      <body className="bg-ebony text-cream">
        {/* Loading screen — importé directement (bundle initial) pour s'afficher avant tout contenu */}
        <LoadingScreen />
        <JsonLd data={ORG_JSONLD} />
        {/* Skip to main content — accessibility */}
        <a href="#main-content" className="skip-link">
          Aller au contenu principal
        </a>

        {/* Static critical shell */}
        <ScrollProgress />
        <div className="grain-overlay" aria-hidden="true" />

        {/* Deferred non-critical client-only bundles */}
        <ClientOnlyComponents />

        <WishlistProvider>
          <ComparatorProvider>
            <CartProvider>
              <ScrollRevealInit />
              <Navbar />
              <main id="main-content">{children}</main>
              <Footer />
              <ComparatorBar />
            </CartProvider>
          </ComparatorProvider>
        </WishlistProvider>
      </body>
    </html>
  );
}
