"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/app/context/CartContext";

export default function CommandeConfirmeePage() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <section className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        <div className="text-6xl mb-8 animate-scale-in">✅</div>
        <h1 className="font-display text-4xl text-cream font-light mb-4 animate-fade-in-up">
          Commande confirmée !
        </h1>
        <p className="text-white/50 leading-relaxed mb-3 animate-fade-in-up-delay">
          Merci pour votre commande. Un email de confirmation vous a été envoyé
          avec tous les détails de votre achat et le suivi de livraison.
        </p>
        <p className="text-gold/60 text-sm mb-10 animate-fade-in-up-delay">
          Livraison estimée sous 3 à 5 jours ouvrés
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center animate-fade-in-up-delay-2">
          <Link
            href="/boutique"
            className="bg-gold text-black px-8 py-4 text-sm tracking-[0.3em] uppercase font-semibold hover:bg-gold-light transition-colors"
          >
            Continuer mes achats
          </Link>
          <Link
            href="/contact"
            className="border border-white/20 text-white/60 px-8 py-4 text-sm tracking-[0.3em] uppercase hover:border-gold/40 hover:text-gold transition-colors"
          >
            Nous contacter
          </Link>
        </div>

        <div className="mt-12 border border-white/10 bg-stone-950/50 p-6 text-left">
          <p className="text-white/40 text-sm mb-3 font-medium">
            Besoin d&apos;aide ?
          </p>
          <p className="text-white/30 text-xs leading-relaxed">
            Pour toute question sur votre commande, contactez-nous :{" "}
            <a
              href="mailto:vpsdirect0@gmail.com"
              className="text-gold/60 hover:text-gold"
            >
              vpsdirect0@gmail.com
            </a>{" "}
            ou au{" "}
            <a href="tel:0664045145" className="text-gold/60 hover:text-gold">
              06 64 04 51 45
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
