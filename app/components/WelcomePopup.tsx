"use client";

import { useState, useEffect } from "react";
import { X, Gift, Copy, Check } from "lucide-react";

const STORAGE_KEY = "vpsd_welcome_seen";
const PROMO_CODE = "BIENVENUE";

export default function WelcomePopup() {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY)) return;
    const t = setTimeout(() => setVisible(true), 5000);
    return () => clearTimeout(t);
  }, []);

  function close() {
    localStorage.setItem(STORAGE_KEY, "1");
    setExiting(true);
    setTimeout(() => { setVisible(false); setExiting(false); }, 450);
  }

  function copyCode() {
    navigator.clipboard.writeText(PROMO_CODE).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    // In production: send to API
  }

  if (!visible) return null;

  return (
    <div className="welcome-overlay" onClick={close}>
      <div
        className={`welcome-modal ${exiting ? "welcome-modal--exit" : "welcome-modal--enter"}`}
        onClick={e => e.stopPropagation()}
      >
        {/* Close */}
        <button onClick={close} className="welcome-close" aria-label="Fermer">
          <X size={16} />
        </button>

        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

        {/* Icon */}
        <div className="flex justify-center mb-5">
          <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/25 flex items-center justify-center">
            <Gift size={28} className="text-gold" />
          </div>
        </div>

        {/* Headline */}
        <div className="text-center mb-6">
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-2">Offre de bienvenue</p>
          <h2 className="font-display text-2xl text-cream font-light mb-2">
            La livraison offerte<br />sur votre 1ère commande
          </h2>
          <p className="text-white/45 text-sm leading-relaxed">
            Utilisez le code ci-dessous pour profiter de la livraison gratuite sur votre première commande.
          </p>
        </div>

        {/* Promo code */}
        <div className="flex items-center gap-3 bg-black/40 border border-gold/25 p-3 mb-6 group">
          <div className="flex-1 text-center">
            <p className="text-white/40 text-[10px] tracking-widest uppercase mb-0.5">Code promo</p>
            <p className="font-display text-2xl text-gold font-semibold tracking-[0.3em]">{PROMO_CODE}</p>
          </div>
          <button
            onClick={copyCode}
            className="flex items-center gap-1.5 px-3 py-2 border border-gold/30 text-gold/70 hover:text-gold hover:border-gold/60 transition-all duration-200 text-xs tracking-wide"
            aria-label="Copier le code"
          >
            {copied ? <><Check size={12} />Copié</> : <><Copy size={12} />Copier</>}
          </button>
        </div>

        {/* Email capture */}
        {!submitted ? (
          <form onSubmit={handleSubmit} className="mb-4">
            <p className="text-white/35 text-xs text-center mb-3">
              Recevez nos offres exclusives par email
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="votre@email.fr"
                className="flex-1 bg-black/30 border border-white/12 px-3 py-2.5 text-sm text-cream placeholder-white/25 outline-none focus:border-gold/40 transition-colors"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-gold text-black text-sm font-medium hover:bg-gold-light transition-colors shrink-0"
              >
                OK
              </button>
            </div>
          </form>
        ) : (
          <div className="text-center py-2 mb-4">
            <p className="text-gold text-sm">✓ Merci ! Votre code arrive par email.</p>
          </div>
        )}

        <button
          onClick={close}
          className="w-full text-center text-white/30 text-xs hover:text-white/50 transition-colors py-1"
        >
          Non merci, continuer sans réduction
        </button>
      </div>
    </div>
  );
}
