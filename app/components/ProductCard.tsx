"use client";

import Link from "next/link";
import { useCart } from "@/app/context/CartContext";
import { useWishlist } from "@/app/context/WishlistContext";
import { useComparator } from "@/app/context/ComparatorContext";
import type { Product } from "@/lib/products";
import { useState, useRef, useCallback, useEffect } from "react";
import { ShoppingBag, Check, Heart, BarChart2 } from "lucide-react";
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

const studioLight: Record<string, string> = {
  homme: "radial-gradient(circle at 20% 15%, rgba(60,100,180,0.12) 0%, transparent 55%)",
  femme: "radial-gradient(circle at 20% 15%, rgba(180,60,90,0.10) 0%, transparent 55%)",
  mixte: "radial-gradient(circle at 20% 15%, rgba(201,168,76,0.10) 0%, transparent 55%)",
};

export default function ProductCard({ product, showLink = true, isBestseller = false }: Props) {
  const { addToCart } = useCart();
  const { isWished, toggle: toggleWish } = useWishlist();
  const { add: addToCompare, remove: removeFromCompare, has: inCompare, isFull } = useComparator();
  const [added, setAdded] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const rafRef = useRef<number>(0);
  const targetTilt = useRef({ x: 0, y: 0 });
  const currentTilt = useRef({ x: 0, y: 0 });
  // Evaluated after mount to avoid SSR mismatch
  const isFinePntr = useRef(false);

  useEffect(() => {
    isFinePntr.current = window.matchMedia("(pointer: fine)").matches;
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (!isFinePntr.current) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const pctX = (e.clientX - rect.left) / rect.width;
    const pctY = (e.clientY - rect.top) / rect.height;
    targetTilt.current = {
      x: (pctY - 0.5) * -12,
      y: (pctX - 0.5) * 12,
    };
    // Spotlight follows cursor
    const spot = spotlightRef.current;
    if (spot) {
      spot.style.background = `radial-gradient(circle at ${pctX * 100}% ${pctY * 100}%, rgba(255,255,255,0.08) 0%, transparent 55%)`;
    }
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (!isFinePntr.current) return;
    const card = cardRef.current;
    if (!card) return;
    card.setAttribute("data-tilting", "true");
    cancelAnimationFrame(rafRef.current);

    const animate = () => {
      currentTilt.current.x += (targetTilt.current.x - currentTilt.current.x) * 0.18;
      currentTilt.current.y += (targetTilt.current.y - currentTilt.current.y) * 0.18;
      const { x, y } = currentTilt.current;
      card.style.transform = `perspective(900px) rotateX(${x}deg) rotateY(${y}deg) translateY(-6px) scale(1.02)`;
      card.style.boxShadow = `0 20px 50px rgba(0,0,0,0.65), 0 0 0 1px rgba(201,168,76,0.3)`;
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!isFinePntr.current) return;
    cancelAnimationFrame(rafRef.current);
    targetTilt.current = { x: 0, y: 0 };

    const card = cardRef.current;
    const spot = spotlightRef.current;
    if (spot) spot.style.background = "";
    if (!card) return;

    // Allow CSS transition to take over for the return
    card.setAttribute("data-tilting", "false");

    // Lerp back to zero, then let CSS handle the rest
    const lerp = () => {
      currentTilt.current.x *= 0.8;
      currentTilt.current.y *= 0.8;
      if (Math.abs(currentTilt.current.x) > 0.1 || Math.abs(currentTilt.current.y) > 0.1) {
        card.style.transform = `perspective(900px) rotateX(${currentTilt.current.x}deg) rotateY(${currentTilt.current.y}deg)`;
        rafRef.current = requestAnimationFrame(lerp);
      } else {
        currentTilt.current = { x: 0, y: 0 };
        card.style.transform = "";
        card.style.boxShadow = "";
        card.removeAttribute("data-tilting");
      }
    };
    rafRef.current = requestAnimationFrame(lerp);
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
      className="card-hover card-lift group relative bg-card border border-[#1F1F1F] hover:border-gold/35 flex flex-col cursor-pointer"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* ── Flacon zone ── */}
      <div
        className={`card-visual relative h-52 bg-gradient-to-b ${bgGradient[product.genre] ?? bgGradient.mixte} flex flex-col items-center justify-end pb-3`}
      >
        {/* Shimmer on hover */}
        <div className="shimmer-overlay" aria-hidden="true" />

        {/* Spotlight */}
        <div ref={spotlightRef} className="card-spotlight" aria-hidden="true" />

        {/* Studio directional light */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: studioLight[product.genre] ?? studioLight.mixte }}
          aria-hidden="true"
        />

        {/* Ambient hover glow */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              background:
                product.genre === "homme"
                  ? "radial-gradient(ellipse at 50% 75%, rgba(30,64,120,0.18) 0%, transparent 60%)"
                  : product.genre === "femme"
                    ? "radial-gradient(ellipse at 50% 75%, rgba(160,50,80,0.15) 0%, transparent 60%)"
                    : "radial-gradient(ellipse at 50% 75%, rgba(201,168,76,0.12) 0%, transparent 60%)",
            }}
          />
        </div>

        {/* Floating bottle — properly contained */}
        <div className="relative z-10 flex flex-col items-center" style={{ marginBottom: 4 }}>
          <div className="bottle-float bottle-glow">
            <FlaconIcon
              genre={product.genre}
              productRef={product.ref}
              isNew={product.nouveaute}
              size={88}
            />
          </div>
          {/* Mirror reflection — unique ref to avoid duplicate SVG IDs */}
          <div
            style={{
              height: 24,
              overflow: "hidden",
              width: 44,
              transform: "scaleY(-1)",
              opacity: 0.1,
              WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 80%)",
              maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 80%)",
              filter: "blur(1px)",
              flexShrink: 0,
            }}
            aria-hidden="true"
          >
            <FlaconIcon genre={product.genre} productRef={`${product.ref}-r`} size={88} />
          </div>
        </div>

        {/* Oval surface under bottle */}
        <div className="bottle-surface" aria-hidden="true" />

        {/* Badges */}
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

        {/* Wishlist heart */}
        <button
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWish(product.ref); }}
          aria-label={isWished(product.ref) ? "Retirer des favoris" : "Ajouter aux favoris"}
          className={`absolute top-3 right-3 z-20 w-8 h-8 flex items-center justify-center transition-all duration-200 ${
            isWished(product.ref)
              ? "text-rose-400 bg-rose-400/15 border border-rose-400/30"
              : "text-white/30 bg-black/30 border border-white/10 hover:text-rose-400 hover:border-rose-400/30"
          }`}
        >
          <Heart size={14} fill={isWished(product.ref) ? "currentColor" : "none"} />
        </button>

        {/* Compare button */}
        <button
          onClick={(e) => {
            e.preventDefault(); e.stopPropagation();
            inCompare(product.ref) ? removeFromCompare(product.ref) : addToCompare(product);
          }}
          aria-label={inCompare(product.ref) ? "Retirer du comparateur" : "Ajouter au comparateur"}
          title={!inCompare(product.ref) && isFull ? "Comparateur plein (3 max)" : undefined}
          className={`absolute top-12 right-3 z-20 w-8 h-8 flex items-center justify-center transition-all duration-200 ${
            inCompare(product.ref)
              ? "text-blue-400 bg-blue-400/15 border border-blue-400/30"
              : isFull
                ? "text-white/15 bg-black/20 border border-white/8 cursor-not-allowed"
                : "text-white/30 bg-black/30 border border-white/10 hover:text-blue-400 hover:border-blue-400/30"
          }`}
        >
          <BarChart2 size={13} />
        </button>

        <span className="absolute bottom-2 right-3 text-white/18 text-[10px] tracking-widest font-mono z-20">
          #{product.ref}
        </span>
      </div>

      {/* ── Text content ── */}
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
        <div className="flex items-center justify-between mt-auto pt-2">
          <div>
            <span className="text-gold text-xl font-display font-semibold">{product.prix} €</span>
            <span className="text-white/22 text-xs ml-1">TTC</span>
          </div>
          <button
            ref={btnRef}
            onClick={handleAdd}
            aria-label={`Ajouter ${product.nom} au panier`}
            className={`btn-ripple relative overflow-hidden flex items-center gap-1.5 px-4 py-2 text-[11px] tracking-widest uppercase font-medium transition-all duration-300 min-h-[36px] ${
              added
                ? "bg-gold text-black"
                : "border border-gold/45 text-gold hover:bg-gold hover:text-black hover:shadow-[0_0_14px_rgba(201,168,76,0.3)]"
            }`}
          >
            {added ? (
              <><Check size={11} strokeWidth={2.5} />Ajouté</>
            ) : (
              <><ShoppingBag size={11} />Ajouter</>
            )}
          </button>
        </div>
      </div>
    </article>
  );

  if (!showLink) return card;
  return <Link href={`/produit/${product.ref}`} className="block">{card}</Link>;
}
