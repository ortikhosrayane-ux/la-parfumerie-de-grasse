"use client";

import { useCart } from "@/app/context/CartContext";
import type { Product } from "@/lib/products";
import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Check } from "lucide-react";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="flex flex-col gap-3">
      <button
        onClick={handleAdd}
        className={`w-full flex items-center justify-center gap-3 py-4 text-sm tracking-[0.3em] uppercase font-semibold transition-all duration-300 ${
          added
            ? "bg-green-800/80 text-white border border-green-700"
            : "bg-gold text-black hover:bg-gold-light hover:shadow-[0_0_40px_rgba(201,168,76,0.4)]"
        }`}
      >
        {added ? (
          <>
            <Check size={16} />
            Ajouté au panier
          </>
        ) : (
          <>
            <ShoppingBag size={16} />
            Ajouter au panier — 28 €
          </>
        )}
      </button>

      {added && (
        <Link
          href="/panier"
          className="w-full text-center border border-gold/40 text-gold py-3 text-sm tracking-[0.2em] uppercase hover:bg-gold hover:text-black transition-all duration-300"
        >
          Voir mon panier →
        </Link>
      )}
    </div>
  );
}
