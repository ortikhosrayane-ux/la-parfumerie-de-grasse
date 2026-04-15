"use client";

import { useState, useEffect, useRef } from "react";
import { X, ShoppingBag } from "lucide-react";

const NOTIFICATIONS = [
  { name: "Sophie",    city: "Paris",       perfume: "Baccarat Rouge" },
  { name: "Karim",     city: "Lyon",        perfume: "Acqua Di Gio" },
  { name: "Amandine",  city: "Bordeaux",    perfume: "Coco Mademoiselle" },
  { name: "Lucas",     city: "Marseille",   perfume: "Sauvage" },
  { name: "Nadia",     city: "Toulouse",    perfume: "Black Opium" },
  { name: "Romain",    city: "Nantes",      perfume: "Le Male" },
  { name: "Clara",     city: "Strasbourg",  perfume: "Miss Dior" },
  { name: "Antoine",   city: "Lille",       perfume: "Oud Wood" },
  { name: "Yasmine",   city: "Nice",        perfume: "La Vie est Belle" },
  { name: "Thomas",    city: "Rennes",      perfume: "Bleu de Chanel" },
  { name: "Léa",       city: "Montpellier", perfume: "J'adore" },
  { name: "Mehdi",     city: "Grenoble",    perfume: "Terre d'Hermès" },
  { name: "Isabelle",  city: "Dijon",       perfume: "Chance" },
  { name: "Julien",    city: "Toulon",      perfume: "Fahrenheit" },
  { name: "Sarah",     city: "Metz",        perfume: "N°5" },
  { name: "Alexis",    city: "Brest",       perfume: "Aventus" },
  { name: "Fatima",    city: "Clermont",    perfume: "Good Girl" },
  { name: "Nicolas",   city: "Orléans",     perfume: "Dior Homme" },
];

const MAX_CLOSES = 3;
const INTERVAL_MIN = 8000;
const INTERVAL_MAX = 13000;
const DISPLAY_DURATION = 5500;

function getRandomInterval() {
  return INTERVAL_MIN + Math.random() * (INTERVAL_MAX - INTERVAL_MIN);
}

export default function SocialProofNotif() {
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(0);
  const [exiting, setExiting] = useState(false);
  const closedCount = useRef(0);
  const indexRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function dismiss() {
    setExiting(true);
    setTimeout(() => {
      setVisible(false);
      setExiting(false);
      closedCount.current += 1;
    }, 350);
  }

  function showNext() {
    if (closedCount.current >= MAX_CLOSES) return;
    indexRef.current = (indexRef.current + 1) % NOTIFICATIONS.length;
    setCurrent(indexRef.current);
    setExiting(false);
    setVisible(true);

    // Auto hide after display duration
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setExiting(true);
      setTimeout(() => {
        setVisible(false);
        setExiting(false);
        // Schedule next
        timerRef.current = setTimeout(showNext, getRandomInterval());
      }, 350);
    }, DISPLAY_DURATION);
  }

  useEffect(() => {
    // Don't show on mobile (coarse pointer)
    if (window.matchMedia("(pointer: coarse)").matches) return;

    // Start after initial delay
    timerRef.current = setTimeout(showNext, 6000);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!visible) return null;

  const notif = NOTIFICATIONS[current];

  return (
    <div
      className={`social-proof-notif ${exiting ? "social-proof-exit" : "social-proof-enter"}`}
      role="status"
      aria-live="polite"
    >
      {/* Dismiss */}
      <button
        onClick={dismiss}
        className="social-proof-close"
        aria-label="Fermer"
      >
        <X size={11} />
      </button>

      <div className="flex items-center gap-3">
        {/* Icon */}
        <div className="w-9 h-9 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center shrink-0">
          <ShoppingBag size={14} className="text-gold" />
        </div>

        {/* Text */}
        <div className="min-w-0">
          <p className="text-cream text-[12px] font-medium leading-snug">
            <span className="text-gold">{notif.name}</span> de {notif.city}
          </p>
          <p className="text-white/50 text-[11px] leading-tight truncate">
            vient d&apos;acheter <span className="text-white/75">{notif.perfume}</span>
          </p>
          <p className="text-white/30 text-[10px] mt-0.5">il y a quelques minutes</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="social-proof-progress" style={{ animationDuration: `${DISPLAY_DURATION}ms` }} />
    </div>
  );
}
