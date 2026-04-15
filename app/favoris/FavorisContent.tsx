"use client";

import { useWishlist } from "@/app/context/WishlistContext";
import { useCart } from "@/app/context/CartContext";
import { produits } from "@/lib/products";
import ProductCard from "@/app/components/ProductCard";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";

export default function FavorisContent() {
  const { wishlist } = useWishlist();
  const { addToCart } = useCart();

  const products = produits.filter(p => wishlist.includes(p.ref));

  function addAllToCart() {
    products.forEach(p => addToCart(p));
  }

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-12 border-b border-white/5 bg-stone-950/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-gold text-xs tracking-[0.4em] uppercase mb-2">Collection personnelle</p>
              <h1 className="font-display text-4xl text-cream font-light flex items-center gap-3">
                <Heart size={28} className="text-rose-400" fill="currentColor" />
                Mes favoris
                {wishlist.length > 0 && (
                  <span className="text-white/30 font-sans text-lg font-normal">
                    ({wishlist.length})
                  </span>
                )}
              </h1>
            </div>

            {products.length > 0 && (
              <button
                onClick={addAllToCart}
                className="flex items-center gap-2 bg-gold text-black px-6 py-3 text-sm font-medium hover:bg-gold-light transition-colors duration-200 tracking-wide"
              >
                <ShoppingBag size={14} />
                Tout ajouter au panier
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 max-w-7xl mx-auto px-6">
        {products.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-20 h-20 rounded-full bg-white/4 border border-white/8 flex items-center justify-center mx-auto mb-6">
              <Heart size={32} className="text-white/20" />
            </div>
            <h2 className="font-display text-2xl text-cream font-light mb-3">
              Aucun favori pour le moment
            </h2>
            <p className="text-white/35 text-sm mb-8 max-w-sm mx-auto">
              Cliquez sur l&apos;icône ♡ sur les fiches produits pour ajouter des parfums à vos favoris.
            </p>
            <Link
              href="/boutique"
              className="inline-block bg-gold text-black px-8 py-3.5 text-sm tracking-[0.2em] uppercase font-medium hover:bg-gold-light transition-colors duration-200"
            >
              Découvrir la boutique
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {products.map(p => (
                <ProductCard key={p.ref} product={p} />
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link
                href="/boutique"
                className="btn-slide-fill relative overflow-hidden inline-block border border-gold/50 text-gold px-10 py-4 text-sm tracking-[0.3em] uppercase hover:text-black transition-all duration-300"
              >
                Continuer mes achats
              </Link>
            </div>
          </>
        )}
      </section>
    </>
  );
}
