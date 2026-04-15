import type { Metadata } from "next";
import FaqContent from "./FaqContent";

export const metadata: Metadata = {
  title: "FAQ — Questions fréquentes",
  description: "Trouvez les réponses à vos questions sur les parfums VPS DIRECT : livraison, qualité, retours, codes promo et plus encore.",
};

export default function FaqPage() {
  return <FaqContent />;
}
