import type { Metadata } from "next";
import FavorisContent from "./FavorisContent";

export const metadata: Metadata = {
  title: "Mes favoris",
  description: "Retrouvez vos parfums favoris VPS DIRECT et ajoutez-les facilement à votre panier.",
};

export default function FavorisPage() {
  return <FavorisContent />;
}
