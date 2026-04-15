"use client";

import { useState, useEffect } from "react";
import { X, Settings, Check } from "lucide-react";

type Consent = {
  analytics: boolean;
  marketing: boolean;
};

const STORAGE_KEY = "vpsd_cookie_consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [consent, setConsent] = useState<Consent>({ analytics: false, marketing: false });
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      // Show after short delay
      const t = setTimeout(() => setVisible(true), 1800);
      return () => clearTimeout(t);
    }
  }, []);

  function hideBanner() {
    setExiting(true);
    setTimeout(() => { setVisible(false); setExiting(false); }, 400);
  }

  function acceptAll() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ analytics: true, marketing: true, date: Date.now() }));
    hideBanner();
  }

  function refuseAll() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ analytics: false, marketing: false, date: Date.now() }));
    hideBanner();
  }

  function savePreferences() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...consent, date: Date.now() }));
    setShowModal(false);
    hideBanner();
  }

  if (!visible) return null;

  return (
    <>
      {/* Banner */}
      <div className={`cookie-banner ${exiting ? "cookie-banner--exit" : "cookie-banner--enter"}`} role="dialog" aria-label="Paramètres des cookies">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1 min-w-0">
            <p className="text-cream text-[13px] font-medium mb-1">🍪 Ce site utilise des cookies</p>
            <p className="text-white/50 text-[11px] leading-relaxed">
              Nous utilisons des cookies pour améliorer votre expérience. Consultez notre{" "}
              <a href="/confidentialite" className="text-gold/70 hover:text-gold transition-colors underline">
                politique de confidentialité
              </a>.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] text-white/50 border border-white/15 hover:border-white/30 hover:text-white/80 transition-all duration-200 tracking-wide"
            >
              <Settings size={11} />
              Configurer
            </button>
            <button
              onClick={refuseAll}
              className="px-3 py-1.5 text-[11px] text-white/50 border border-white/15 hover:border-white/30 hover:text-white/80 transition-all duration-200 tracking-wide"
            >
              Refuser
            </button>
            <button
              onClick={acceptAll}
              className="flex items-center gap-1.5 px-4 py-1.5 text-[11px] bg-gold text-black font-medium hover:bg-gold-light transition-colors duration-200 tracking-wide"
            >
              <Check size={11} />
              Tout accepter
            </button>
          </div>
        </div>
      </div>

      {/* Config modal */}
      {showModal && (
        <div className="cookie-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="cookie-modal" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl text-cream">Paramètres des cookies</h2>
              <button onClick={() => setShowModal(false)} className="text-white/40 hover:text-white transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Essential cookies — always on */}
            <div className="cookie-row mb-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-cream text-sm font-medium mb-1">Cookies essentiels</p>
                  <p className="text-white/40 text-xs leading-relaxed">Nécessaires au fonctionnement du site (panier, session). Ne peuvent pas être désactivés.</p>
                </div>
                <div className="cookie-toggle cookie-toggle--on shrink-0 mt-0.5">
                  <span className="cookie-toggle-thumb" />
                </div>
              </div>
            </div>

            {/* Analytics */}
            <div className="cookie-row mb-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-cream text-sm font-medium mb-1">Cookies analytiques</p>
                  <p className="text-white/40 text-xs leading-relaxed">Nous aident à comprendre comment vous utilisez le site pour améliorer votre expérience.</p>
                </div>
                <button
                  onClick={() => setConsent(c => ({ ...c, analytics: !c.analytics }))}
                  className={`cookie-toggle shrink-0 mt-0.5 ${consent.analytics ? "cookie-toggle--on" : ""}`}
                  aria-checked={consent.analytics}
                  role="switch"
                >
                  <span className="cookie-toggle-thumb" />
                </button>
              </div>
            </div>

            {/* Marketing */}
            <div className="cookie-row mb-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-cream text-sm font-medium mb-1">Cookies marketing</p>
                  <p className="text-white/40 text-xs leading-relaxed">Permettent de vous proposer des publicités et offres personnalisées sur d&apos;autres sites.</p>
                </div>
                <button
                  onClick={() => setConsent(c => ({ ...c, marketing: !c.marketing }))}
                  className={`cookie-toggle shrink-0 mt-0.5 ${consent.marketing ? "cookie-toggle--on" : ""}`}
                  aria-checked={consent.marketing}
                  role="switch"
                >
                  <span className="cookie-toggle-thumb" />
                </button>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={refuseAll}
                className="flex-1 py-3 text-sm text-white/50 border border-white/15 hover:border-white/30 hover:text-white/80 transition-all duration-200 tracking-wide"
              >
                Tout refuser
              </button>
              <button
                onClick={savePreferences}
                className="flex-1 py-3 text-sm bg-gold text-black font-medium hover:bg-gold-light transition-colors duration-200 tracking-wide"
              >
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
