"use client";

import Link from "next/link";
import { useCart } from "@/app/context/CartContext";
import type { Product } from "@/lib/products";
import { useState, useRef, useCallback } from "react";
import { ShoppingBag, Check } from "lucide-react";
import FlaconIcon from "./FlaconIcon";

interface Props {
  product: Product;
  showLink?: boolean;
  isBestseller?: boolean;
}

const bgGradient: Record<string, string> = {
  homme: "from-[#050d1a] via-[#0b1f35] to-[#060e1c]",
  femme: "from-[#120508] via-[#200a14] to-[#100408]",
  mixte: "from-[#0e0900] via-[#1e1400] to-[#0a0700]",
};

// Studio light (top-left radial) per genre
const studioLight: Record<string, string> = {
  homme: "radial-gradient(circle at 20% 15%, rgba(80,120,200,0.14) 0%, transparent 55%)",
  femme: "radial-gradient(circle at 20% 15%, rgba(200,80,110,0.12) 0%, transparent 55%)",
  mixte: "radial-gradient(circle at 20% 15%, rgba(201,168,76,0.12) 0%, transparent 55%)",
};

export default function ProductCard({ product, showLink = true, isBestseller = false }: Props) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const rafRef = useRef<number>(0);
  const targetTilt = useRef({ x: 0, y: 0 });
  const currentTilt = useRef({ x: 0, y: 0 });

  // 3D tilt + spotlight — desktop only
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const pctX = x / rect.width;
    const pctY = y / rect.height;

    targetTilt.current = {
      x: (pctY - 0.5) * -14,
      y: (pctX - 0.5) * 14,
    };

    // Spotlight
    const spot = spotlightRef.current;
    if (spot) {
      spot.style.background = `radial-gradient(circle at ${pctX * 100}% ${pctY * 100}%, rgba(255,255,255,0.09) 0%, transparent 55%)`;
    }
  }, []);

  const handleMouseEnter = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;

    const animate = () => {
      currentTilt.current.x += (targetTilt.current.x - currentTilt.current.x) * 0.18;
      currentTilt.current.y += (targetTilt.current.y - currentTilt.current.y) * 0.18;
      const { x, y } = currentTilt.current;
      card.style.transform = `perspective(900px) rotateX(${x}deg) rotateY(${y}deg) translateY(-6px) scale(1.018)`;
      card.style.boxShadow = `0 24px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(201,168,76,0.32), 0 0 28px rgba(201,168,76,0.1)`;
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
  }, []);

  const handleMouseLeave = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    targetTilt.current = { x: 0, y: 0 };

    const card = cardRef.current;
    const spot = spotlightRef.current;
    if (card) {
      card.style.transform = "";
      card.style.boxShadow = "";
    }
    if (spot) spot.style.background = "";

    // Lerp back to neutral
    const lerp = () => {
      currentTilt.current.x *= 0.82;
      currentTilt.current.y *= 0.82;
      if (Math.abs(currentTilt.current.x) > 0.05 || Math.abs(currentTilt.current.y) > 0.05) {
        requestAnimationFrame(lerp);
      } else {
        currentTilt.current = { x: 0, y: 0 };
      }
    };
    requestAnimationFrame(lerp);
  }, []);

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();

    // Ripple
    const btn = btnRef.current;
    if (btn) {
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 1.8;
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      const ripple = document.createElement("span");
      ripple.className = "ripple-dot";
      ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px;background:rgba(255,255,255,0.25);`;
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    }

    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  const card = (
    <article
      ref={cardRef}
      className="card-hover card-lift group relative bg-card border border-[#1F1F1F] hover:border-gold/35 flex flex-col overflow-hidden cursor-pointer"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* ── Zone flacon ── */}
      <div
        className={`card-visual relative h-52 bg-gradient-to-b ${bgGradient[product.genre] ?? bgGradient.mixte} flex items-center justify-center overflow-hidden`}
      >
        {/* Shimmer overlay */}
        <div className="shimmer-overlay" aria-hidden="true" />

        {/* Spotlight (follows mouse) */}
        <div ref={spotlightRef} className="card-spotlight" aria-hidden="true" />

        {/* Studio directional light */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: studioLight[product.genre] ?? studioLight.mixte }}
          aria-hidden="true"
        />

        {/* Halo ambiant au hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              background:
                product.genre === "homme"
                  ? "radial-gradient(ellipse at 50% 70%, rgba(30,64,120,0.22) 0%, transparent 65%)"
                  : product.genre === "femme"
                    ? "radial-gradient(ellipse at 50% 70%, rgba(180,60,90,0.18) 0%, transparent 65%)"
                    : "radial-gradient(ellipse at 50% 70%, rgba(201,168,76,0.14) 0%, transparent 65%)",
            }}
          />
        </div>

        {/* Flacon SVG + floating */}
        <div className="relative z-10 flex flex-col items-center">
          {/* Surface brillante */}
          <div className="relative">
            <div className="bottle-float bottle-glow">
              <FlaconIcon
                genre={product.genre}
                productRef={product.ref}
                isNew={product.nouveaute}
                size={92}
              />
            </div>
          </div>

          {/* Reflet miroir */}
          <div className="bottle-reflection" style={{ marginTop: -12, height: 36, overflow: "hidden" }}>
            <FlaconIcon
              genre={product.genre}
              productRef={product.ref}
              size={92}
            />
          </div>
        </div>

        {/* Surface ovale brillante */}
        <div className="bottle-surface" aria-hidden="true" />

        {/* ── Badges ── */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-20">
          {product.nouveaute && (
            <span className="bg-gold text-black text-[10px] font-bold tracking-[0.2em] uppercase px-2 py-0.5">
              NEW
            </span>
          )}
          {product.stockLimite && (
            <span className="bg-white/8 border border-white/20 text-white/65 text-[9px] font-medium tracking-wider uppercase px-2 py-0.5">
              Stock limité
            </span>
          )}
          {isBestseller && !product.nouveaute && (
            <span className="bg-gold/15 border border-gold/35 text-gold text-[9px] font-medium tracking-wider uppercase px-2 py-0.5">
              Bestseller
            </span>
          )}
        </div>

        {/* Ref */}
        <span className="absolute bottom-2 right-3 text-white/18 text-[10px] tracking-widest font-mono z-20">
          #{product.ref}
        </span>
      </div>

      {/* ── Contenu ── */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <p className="text-gold/55 text-[10px] tracking-[0.3em] uppercase font-medium">
          Inspiré de {product.marque}
        </p>

        <div>
          <h3 className="font-display text-[17px] text-cream group-hover:text-gold transition-colors duration-300 leading-snug">
            {product.nom}
          </h3>
          <p className="text-muted text-[11px] tracking-wide mt-0.5">
            {product.famille} · {product.contenance}
          </p>
        </div>

        <p className="text-white/38 text-xs leading-relaxed line-clamp-2">
          {product.description}
        </p>

        {/* Prix + CTA */}
        <div className="flex items-center justify-between mt-auto pt-2">
          <div>
            <span className="text-gold text-xl font-display font-semibold">
              {product.prix} €
            </span>
            <span className="text-white/22 text-xs ml-1">TTC</span>
          </div>
          <button
            ref={btnRef}
            onClick={handleAdd}
            aria-label={`Ajouter ${product.nom} au panier`}
            className={`btn-ripple relative overflow-hidden flex items-center gap-1.5 px-4 py-2 text-[11px] tracking-widest uppercase font-medium transition-all duration-300 min-h-[36px] ${
              added
                ? "bg-gold text-black"
                : "border border-gold/45 text-gold hover:bg-gold hover:text-black hover:shadow-[0_0_16px_rgba(201,168,76,0.3)]"
            }`}
          >
            {added ? (
              <>
                <Check size={11} strokeWidth={2.5} />
                Ajouté
              </>
            ) : (
              <>
                <ShoppingBag size={11} />
                Ajouter
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );

  if (!showLink) return card;

  return (
    <Link href={`/produit/${product.ref}`} className="block">
      {card}
    </Link>
  );
}
