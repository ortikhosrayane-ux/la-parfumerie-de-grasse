import { Suspense } from "react";
import BoutiqueContent from "./BoutiqueContent";

export const metadata = {
  title: "Boutique — Tous nos Parfums | VPS DIRECT",
  description:
    "Explorez notre collection de parfums homme, femme et mixte inspirés des grandes marques. 28€ le flacon 100ml. Livraison gratuite dès 5 flacons.",
  alternates: { canonical: "https://vpsdirect.fr/boutique" },
  openGraph: {
    title: "Boutique — Tous nos Parfums | VPS DIRECT",
    description: "70+ parfums inspirés · Homme, Femme, Mixte · 28€ le 100ml",
    type: "website",
    url: "https://vpsdirect.fr/boutique",
  },
};

export default function BoutiquePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-white/30 text-sm tracking-widest uppercase animate-pulse">
            Chargement…
          </div>
        </div>
      }
    >
      <BoutiqueContent />
    </Suspense>
  );
}
