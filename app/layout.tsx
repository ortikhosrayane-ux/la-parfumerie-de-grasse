import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/app/context/CartContext";
import { WishlistProvider } from "@/app/context/WishlistContext";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import CustomCursor from "@/app/components/CustomCursor";
import LoadingScreen from "@/app/components/LoadingScreen";
import ScrollRevealInit from "@/app/components/ScrollRevealInit";
import MouseTrail from "@/app/components/MouseTrail";
import ScrollProgress from "@/app/components/ScrollProgress";
import SocialProofNotif from "@/app/components/SocialProofNotif";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import CookieBanner from "@/app/components/CookieBanner";
import WelcomePopup from "@/app/components/WelcomePopup";
import BackToTop from "@/app/components/BackToTop";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-sub",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | VPS DIRECT — Parfums à -80%",
    default: "VPS DIRECT — Parfums de Grandes Marques à -80%",
  },
  description:
    "Parfums inspirés des plus grandes maisons. Flacon vaporisateur 100 ml au prix unique de 28 €. Satisfait ou remboursé. Basé à Villeneuve-Loubet (Grasse).",
  keywords: ["parfums", "parfums pas chers", "parfums inspirés", "VPS DIRECT", "28 euros", "100ml"],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.svg",
  },
  openGraph: {
    title: "VPS DIRECT — Parfums de Grandes Marques à -80%",
    description: "100 ml · Prix unique 28 € · Satisfait ou Remboursé · Grasse",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${playfair.variable} ${cormorant.variable} ${inter.variable}`}
    >
      <body className="bg-ebony text-cream">
        <LoadingScreen />
        <CustomCursor />
        <MouseTrail />
        <ScrollProgress />
        {/* Animated film grain overlay */}
        <div className="grain-overlay" aria-hidden="true" />
        <SocialProofNotif />
        <WhatsAppButton />
        <BackToTop />
        <CookieBanner />
        <WelcomePopup />
        <WishlistProvider>
          <CartProvider>
            <ScrollRevealInit />
            <Navbar />
            <main>{children}</main>
            <Footer />
          </CartProvider>
        </WishlistProvider>
      </body>
    </html>
  );
}
