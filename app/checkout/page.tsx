"use client";

import { useCart } from "@/app/context/CartContext";
import Link from "next/link";
import { useState } from "react";
import { Lock, ShoppingBag } from "lucide-react";
import FlaconIcon from "@/app/components/FlaconIcon";

export default function CheckoutPage() {
  const { items, total, itemCount, fraisPort, totalFinal, flaconGratuit, clearCart } =
    useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const netTotal = totalFinal - flaconGratuit * 28;

  async function handleStripeCheckout() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            ref: item.ref,
            nom: item.nom,
            marque: item.marque,
            quantite: item.quantite,
            prix: item.prix,
          })),
          fraisPort,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Erreur serveur");
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Une erreur est survenue. Réessayez."
      );
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <section className="min-h-[75vh] flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="font-display text-3xl text-cream font-light mb-4">
            Votre panier est vide
          </h1>
          <Link
            href="/boutique"
            className="inline-block bg-gold text-black px-8 py-3 text-sm tracking-widest uppercase font-medium hover:bg-gold-light transition-colors"
          >
            Voir la boutique
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Header */}
      <div className="border-b border-white/10 py-10 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-gold text-xs tracking-[0.5em] uppercase mb-2">
            Finaliser ma commande
          </p>
          <h1 className="font-display text-4xl text-cream font-light">
            Récapitulatif
          </h1>
        </div>
      </div>

      <section className="max-w-5xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-2 gap-10">
          {/* Order summary */}
          <div>
            <h2 className="font-display text-xl text-cream mb-5">
              Votre commande
            </h2>
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.ref}
                  className="flex items-center gap-4 bg-stone-950 border border-white/8 p-4"
                >
                  <div
                    className={`w-14 h-14 shrink-0 flex items-center justify-center bg-gradient-to-b ${
                      item.genre === "homme"
                        ? "from-slate-900 to-slate-950"
                        : item.genre === "femme"
                          ? "from-rose-950/60 to-slate-950"
                          : "from-amber-950/40 to-slate-950"
                    }`}
                  >
                    <FlaconIcon genre={item.genre} productRef={item.ref} size={40} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">
                      {item.nom}
                    </p>
                    <p className="text-white/30 text-xs">
                      Inspiré de {item.marque} · {item.quantite}×
                    </p>
                  </div>
                  <p className="text-gold text-sm shrink-0">
                    {(item.prix * item.quantite).toFixed(2)} €
                  </p>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="mt-5 bg-stone-950 border border-white/10 p-5 space-y-2 text-sm">
              <div className="flex justify-between text-white/50">
                <span>Sous-total ({itemCount} flacons)</span>
                <span>{total.toFixed(2)} €</span>
              </div>
              {flaconGratuit > 0 && (
                <div className="flex justify-between text-gold">
                  <span>🎁 {flaconGratuit} flacon{flaconGratuit > 1 ? "s" : ""} offert{flaconGratuit > 1 ? "s" : ""}</span>
                  <span>-{(flaconGratuit * 28).toFixed(2)} €</span>
                </div>
              )}
              <div className="flex justify-between text-white/50">
                <span>Frais de port</span>
                <span className={fraisPort === 0 ? "text-gold" : ""}>
                  {fraisPort === 0 ? "Offerts" : `${fraisPort.toFixed(2)} €`}
                </span>
              </div>
              <div className="flex justify-between font-semibold text-white border-t border-white/10 pt-2 mt-2">
                <span>Total TTC</span>
                <span className="text-gold font-display text-xl">
                  {netTotal.toFixed(2)} €
                </span>
              </div>
            </div>

            <div className="mt-5 text-xs text-white/25 space-y-1">
              <p>✓ Paiement sécurisé Stripe (SSL)</p>
              <p>✓ Satisfait ou Remboursé sous 14 jours</p>
              <p>✓ Adresse de livraison collectée via Stripe Checkout</p>
            </div>
          </div>

          {/* Payment */}
          <div>
            <h2 className="font-display text-xl text-cream mb-5">Paiement</h2>

            <div className="bg-stone-950 border border-white/10 p-7">
              <p className="text-white/50 text-sm leading-relaxed mb-6">
                Vous serez redirigé vers la page de paiement sécurisée de
                Stripe pour saisir vos coordonnées et votre adresse de
                livraison.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {["Visa", "Mastercard", "Amex", "Apple Pay", "Google Pay"].map(
                  (brand) => (
                    <span
                      key={brand}
                      className="text-[11px] text-white/30 border border-white/10 px-2.5 py-1 rounded"
                    >
                      {brand}
                    </span>
                  )
                )}
              </div>

              {error && (
                <div className="bg-red-950/50 border border-red-500/30 text-red-300 text-sm p-4 mb-5">
                  {error}
                  <br />
                  <span className="text-red-400/60 text-xs mt-1 block">
                    Si le problème persiste, contactez-nous au 06 64 04 51 45.
                  </span>
                </div>
              )}

              <button
                onClick={handleStripeCheckout}
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 bg-gold text-black py-4 text-sm tracking-[0.3em] uppercase font-semibold hover:bg-gold-light hover:shadow-[0_0_40px_rgba(201,168,76,0.4)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    Redirection…
                  </>
                ) : (
                  <>
                    <Lock size={15} />
                    Payer {netTotal.toFixed(2)} € en sécurité
                  </>
                )}
              </button>

              <p className="text-white/20 text-[10px] text-center mt-4 leading-relaxed">
                En cliquant sur Payer, vous acceptez nos{" "}
                <Link href="/cgv" className="underline hover:text-white/40">
                  CGV
                </Link>{" "}
                et notre{" "}
                <Link
                  href="/politique-confidentialite"
                  className="underline hover:text-white/40"
                >
                  politique de confidentialité
                </Link>
                .
              </p>
            </div>

            <div className="mt-5">
              <Link
                href="/panier"
                className="flex items-center gap-2 text-white/30 hover:text-gold text-sm transition-colors group"
              >
                <ShoppingBag size={14} />
                Modifier mon panier
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
