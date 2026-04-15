"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/app/context/CartContext";
import FlaconIcon from "@/app/components/FlaconIcon";
import { Trash2, Plus, Minus, Gift, Tag, Check, X } from "lucide-react";

const PROMO_CODES: Record<string, { type: "shipping" | "percent" | "bottle"; label: string; value: number }> = {
  "BIENVENUE": { type: "shipping",  label: "Livraison offerte",     value: 0 },
  "VPS10":     { type: "percent",   label: "-10% sur la commande",  value: 10 },
  "FIDELE":    { type: "bottle",    label: "1 flacon offert",       value: 1 },
};

export default function PanierPage() {
  const {
    items,
    removeFromCart,
    updateQuantity,
    total,
    itemCount,
    fraisPort,
    totalFinal,
    flaconGratuit,
  } = useCart();

  const [promoInput, setPromoInput] = useState("");
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [promoError, setPromoError] = useState("");
  const [promoSuccess, setPromoSuccess] = useState(false);

  const promoData = appliedCode ? PROMO_CODES[appliedCode] : null;

  // Computed values with promo applied
  const shippingOverride = promoData?.type === "shipping" ? 0 : null;
  const effectiveShipping = shippingOverride !== null ? shippingOverride : fraisPort;
  const percentDiscount = promoData?.type === "percent" ? Math.round(total * (promoData.value / 100) * 100) / 100 : 0;
  const bottleDiscount = promoData?.type === "bottle" ? 28 : 0;
  const finalTotal = Math.max(0, total - percentDiscount - bottleDiscount + effectiveShipping - flaconGratuit * 28);

  function applyPromo() {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setAppliedCode(code);
      setPromoError("");
      setPromoSuccess(true);
      setTimeout(() => setPromoSuccess(false), 2000);
    } else {
      setPromoError("Code invalide ou expiré");
      setTimeout(() => setPromoError(""), 3000);
    }
  }

  function removePromo() {
    setAppliedCode(null);
    setPromoInput("");
  }

  if (items.length === 0) {
    return (
      <section className="min-h-[75vh] flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="text-7xl mb-8">🛍️</div>
          <h1 className="font-display text-4xl text-cream font-light mb-4">
            Votre panier est vide
          </h1>
          <p className="text-white/40 mb-10 leading-relaxed">
            Explorez nos {" "}
            <strong className="text-white/60">70+ parfums inspirés</strong>{" "}
            à seulement 28 € chacun.
          </p>
          <Link
            href="/boutique"
            className="inline-block bg-gold text-black px-10 py-4 text-sm tracking-[0.3em] uppercase font-semibold hover:bg-gold-light transition-colors"
          >
            Découvrir la boutique
          </Link>
        </div>
      </section>
    );
  }

  const prochainSeuil = 10 - (itemCount % 10);
  const flaconsSeuil = prochainSeuil === 10 ? 0 : prochainSeuil;

  return (
    <>
      {/* Header */}
      <div className="border-b border-white/10 py-10 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-gold text-xs tracking-[0.5em] uppercase mb-2">
            Mon panier
          </p>
          <h1 className="font-display text-4xl text-cream font-light">
            {itemCount} flacon{itemCount > 1 ? "s" : ""}
          </h1>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* ── Items ── */}
          <div className="lg:col-span-2 space-y-3">
            {/* Flacon gratuit banner */}
            {flaconGratuit > 0 && (
              <div className="bg-gold/10 border border-gold/30 p-4 flex items-center gap-3">
                <Gift size={20} className="text-gold shrink-0" />
                <p className="text-gold text-sm">
                  <strong>{flaconGratuit} flacon{flaconGratuit > 1 ? "s" : ""} gratuit{flaconGratuit > 1 ? "s" : ""}</strong> inclus dans votre commande !
                  Vous pourrez choisir vos flacons offerts lors de la commande.
                </p>
              </div>
            )}

            {/* Progress to next free bottle */}
            {flaconsSeuil > 0 && (
              <div className="bg-stone-950 border border-white/10 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Gift size={14} className="text-gold/60" />
                  <p className="text-white/50 text-xs">
                    Plus que{" "}
                    <strong className="text-white/70">
                      {flaconsSeuil} flacon{flaconsSeuil > 1 ? "s" : ""}
                    </strong>{" "}
                    pour obtenir un flacon gratuit !
                  </p>
                </div>
                <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gold transition-all duration-500"
                    style={{ width: `${((itemCount % 10) / 10) * 100}%` }}
                  />
                </div>
              </div>
            )}

            {items.map((item) => (
              <article
                key={item.ref}
                className="bg-stone-950 border border-white/8 p-5 flex gap-5 hover:border-white/15 transition-colors"
              >
                {/* Visual */}
                <div
                  className={`w-20 h-20 shrink-0 flex items-center justify-center bg-gradient-to-b ${
                    item.genre === "homme"
                      ? "from-slate-900 to-slate-950"
                      : item.genre === "femme"
                        ? "from-rose-950/60 to-slate-950"
                        : "from-amber-950/40 to-slate-950"
                  }`}
                >
                  <FlaconIcon genre={item.genre} productRef={item.ref} size={55} />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-gold/50 text-[10px] tracking-wider uppercase mb-0.5">
                        Inspiré de {item.marque}
                      </p>
                      <h3 className="font-display text-lg text-cream">
                        {item.nom}
                      </h3>
                      <p className="text-white/30 text-xs mt-0.5">
                        {item.contenance} · Ref. #{item.ref}
                      </p>
                    </div>
                    <p className="text-gold font-display text-lg shrink-0">
                      {(item.prix * item.quantite).toFixed(2)} €
                    </p>
                  </div>

                  {/* Controls */}
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-white/15">
                      <button
                        onClick={() =>
                          updateQuantity(item.ref, item.quantite - 1)
                        }
                        className="w-8 h-8 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5 transition-colors"
                        aria-label="Diminuer"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-10 text-center text-white text-sm tabular-nums">
                        {item.quantite}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.ref, item.quantite + 1)
                        }
                        className="w-8 h-8 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5 transition-colors"
                        aria-label="Augmenter"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.ref)}
                      className="flex items-center gap-1.5 text-white/20 hover:text-red-400 text-xs transition-colors"
                      aria-label="Supprimer"
                    >
                      <Trash2 size={13} />
                      Supprimer
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* ── Récapitulatif ── */}
          <div>
            <div className="bg-stone-950 border border-white/10 p-7 sticky top-24">
              <h2 className="font-display text-xl text-cream mb-6">
                Récapitulatif
              </h2>

              {/* Items summary */}
              <div className="space-y-2 text-sm border-b border-white/10 pb-4 mb-4 max-h-40 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.ref} className="flex justify-between text-xs">
                    <span className="text-white/50 truncate max-w-[160px]">
                      {item.nom}{" "}
                      <span className="text-white/25">× {item.quantite}</span>
                    </span>
                    <span className="text-white/60 shrink-0 ml-2">
                      {(item.prix * item.quantite).toFixed(2)} €
                    </span>
                  </div>
                ))}
              </div>

              {/* Promo code */}
              <div className="mb-5">
                {appliedCode ? (
                  <div className="flex items-center justify-between bg-gold/10 border border-gold/30 px-3 py-2">
                    <div className="flex items-center gap-2 text-gold">
                      <Tag size={12} />
                      <span className="text-xs font-medium tracking-wider">{appliedCode}</span>
                      <span className="text-gold/60 text-xs">— {promoData?.label}</span>
                    </div>
                    <button onClick={removePromo} className="text-white/30 hover:text-white/70 transition-colors">
                      <X size={13} />
                    </button>
                  </div>
                ) : (
                  <div>
                    <p className="text-white/30 text-xs mb-2 tracking-wide">Code promo</p>
                    <div className="flex gap-0">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={e => { setPromoInput(e.target.value.toUpperCase()); setPromoError(""); }}
                        onKeyDown={e => e.key === "Enter" && applyPromo()}
                        placeholder="EX: BIENVENUE"
                        className="flex-1 min-w-0 bg-black/30 border border-white/10 px-3 py-2 text-xs text-cream placeholder-white/20 outline-none focus:border-gold/30 transition-colors font-mono tracking-wider"
                      />
                      <button
                        onClick={applyPromo}
                        className={`px-3 py-2 text-xs font-medium transition-all duration-200 shrink-0 ${
                          promoSuccess
                            ? "bg-green-600 text-white"
                            : "bg-gold/80 hover:bg-gold text-black"
                        }`}
                      >
                        {promoSuccess ? <Check size={13} /> : "OK"}
                      </button>
                    </div>
                    {promoError && (
                      <p className="text-red-400/80 text-[11px] mt-1 animate-fade-in">{promoError}</p>
                    )}
                  </div>
                )}
              </div>

              {/* Totals */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/50">Sous-total ({itemCount} fl.)</span>
                  <span className="text-white/70">{total.toFixed(2)} €</span>
                </div>
                {flaconGratuit > 0 && (
                  <div className="flex justify-between text-gold">
                    <span className="flex items-center gap-1.5">
                      <Gift size={12} />
                      {flaconGratuit} flacon{flaconGratuit > 1 ? "s" : ""} offert{flaconGratuit > 1 ? "s" : ""}
                    </span>
                    <span>
                      -{(flaconGratuit * 28).toFixed(2)} €
                    </span>
                  </div>
                )}
                {percentDiscount > 0 && (
                  <div className="flex justify-between text-gold">
                    <span className="flex items-center gap-1.5"><Tag size={12} />{appliedCode} (-{promoData?.value}%)</span>
                    <span>-{percentDiscount.toFixed(2)} €</span>
                  </div>
                )}
                {bottleDiscount > 0 && (
                  <div className="flex justify-between text-gold">
                    <span className="flex items-center gap-1.5"><Gift size={12} />{appliedCode} (1 flacon)</span>
                    <span>-{bottleDiscount.toFixed(2)} €</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-white/50">Frais de port</span>
                  <span className={effectiveShipping === 0 ? "text-gold" : "text-white/70"}>
                    {effectiveShipping === 0 ? "Offerts ✓" : `${effectiveShipping.toFixed(2)} €`}
                  </span>
                </div>
                {effectiveShipping > 0 && (
                  <p className="text-white/20 text-[11px] italic">
                    Livraison offerte dès 5 flacons ou avec le code BIENVENUE
                  </p>
                )}
              </div>

              {/* Total */}
              <div className="border-t border-white/10 mt-5 pt-5 flex justify-between items-center">
                <span className="text-white font-medium">Total TTC</span>
                <span className="font-display text-2xl text-gold">
                  {finalTotal.toFixed(2)} €
                </span>
              </div>

              <Link
                href="/checkout"
                className="mt-6 w-full flex items-center justify-center bg-gold text-black py-4 text-sm tracking-[0.3em] uppercase font-semibold hover:bg-gold-light hover:shadow-[0_0_30px_rgba(201,168,76,0.35)] transition-all duration-300"
              >
                Passer la commande
              </Link>

              <p className="text-white/20 text-[10px] text-center mt-3">
                🔒 Paiement sécurisé SSL · Stripe
              </p>

              {/* Reassurance */}
              <div className="mt-4 pt-4 border-t border-white/8 space-y-1">
                {[
                  "✓ Satisfait ou Remboursé 14 jours",
                  "✓ Livraison suivie",
                  "✓ Service client : 06 64 04 51 45",
                ].map((item) => (
                  <p key={item} className="text-white/25 text-[11px]">
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Continue */}
        <div className="mt-10 pt-8 border-t border-white/8">
          <Link
            href="/boutique"
            className="inline-flex items-center gap-2 text-white/30 hover:text-gold text-sm tracking-wide transition-colors group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">
              ←
            </span>
            Continuer mes achats
          </Link>
        </div>
      </section>
    </>
  );
}
