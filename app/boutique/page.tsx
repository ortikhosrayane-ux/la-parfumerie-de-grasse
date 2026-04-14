import { Suspense } from "react";
import BoutiqueContent from "./BoutiqueContent";

export const metadata = {
  title: "Boutique — Tous nos parfums à 28 €",
  description:
    "Parcourez notre catalogue de 70+ parfums inspirés des plus grandes maisons. Homme, Femme, Mixte. Prix unique 28 € · 100 ml.",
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
