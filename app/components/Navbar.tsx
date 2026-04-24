"use client";

import Link from "next/link";
import { useCart } from "@/app/context/CartContext";
import { useWishlist } from "@/app/context/WishlistContext";
import { useEffect, useRef, useState, useCallback } from "react";
import { ShoppingBag, Menu, X, Phone, Mail, Heart, Search } from "lucide-react";

export default function Navbar() {
  const { itemCount } = useCart();
  const { count: wishCount } = useWishlist();

  const openSearch = useCallback(() => {
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true }));
  }, []);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [badgeKey, setBadgeKey] = useState(0); // reset pour re-trigger animation
  const prevCount = useRef(itemCount);

  /* Compact navbar au scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Bounce badge quand itemCount augmente */
  useEffect(() => {
    if (itemCount > prevCount.current) {
      setBadgeKey((k) => k + 1);
    }
    prevCount.current = itemCount;
  }, [itemCount]);

  const navLinks = [
    { href: "/",         label: "Accueil" },
    { href: "/boutique", label: "Boutique" },
    { href: "/guide",    label: "Guide" },
    { href: "/faq",      label: "FAQ" },
    { href: "/contact",  label: "Contact" },
  ];

  return (
    <>
      {/* ── Top bar ── */}
      <div className="bg-gold/10 border-b border-gold/20 py-1.5 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <p className="text-gold/70 text-[11px] tracking-widest">
            Parfums Inspirés à -80% — Flacon 100 ml · Prix unique{" "}
            <strong>28 €</strong>
          </p>
          <div className="flex items-center gap-6">
            <a
              href="tel:0664045145"
              className="flex items-center gap-1.5 text-white/40 hover:text-gold text-[11px] transition-colors duration-200"
            >
              <Phone size={11} />
              06 64 04 51 45
            </a>
            <a
              href="mailto:vpsdirect0@gmail.com"
              className="flex items-center gap-1.5 text-white/40 hover:text-gold text-[11px] transition-colors duration-200"
            >
              <Mail size={11} />
              vpsdirect0@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* ── Main navbar ── */}
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 relative ${
          scrolled
            ? "bg-black/90 backdrop-blur-xl border-white/12 shadow-[0_4px_24px_rgba(0,0,0,0.6)] py-0"
            : "bg-ebony/80 backdrop-blur-md border-white/8"
        }`}
      >
        {/* Gold bottom line */}
        <span className="navbar-gold-line absolute left-0 right-0 bottom-0" aria-hidden="true" />
        <div
          className={`max-w-7xl mx-auto px-6 flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled ? "h-13" : "h-16"
          }`}
        >
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group shrink-0">
            <span
              className={`text-gold font-display tracking-[0.15em] uppercase font-light transition-all duration-300 ${
                scrolled ? "text-[8px]" : "text-[10px]"
              }`}
            >
              La Parfumerie
            </span>
            <span
              className={`logo-shimmer font-display tracking-[0.1em] uppercase font-semibold -mt-0.5 transition-all duration-300 ${
                scrolled ? "text-base" : "text-lg"
              }`}
            >
              de Grasse
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link-center relative text-white/55 hover:text-gold text-sm tracking-[0.15em] uppercase transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right: search + favoris + panier + burger */}
          <div className="flex items-center gap-4">
            {/* Search trigger */}
            <button
              onClick={openSearch}
              aria-label="Rechercher (Ctrl+K)"
              className="hidden md:flex items-center gap-2 text-white/35 hover:text-gold transition-colors duration-200 border border-white/8 hover:border-gold/30 px-3 py-1.5 text-xs"
            >
              <Search size={13} />
              <span className="text-white/25">Ctrl K</span>
            </button>

            {/* Wishlist */}
            <Link
              href="/favoris"
              className="relative hidden sm:flex items-center text-white/55 hover:text-rose-400 transition-colors duration-200"
              aria-label={`Favoris — ${wishCount} article${wishCount !== 1 ? "s" : ""}`}
            >
              <Heart size={scrolled ? 17 : 19} strokeWidth={1.5} fill={wishCount > 0 ? "currentColor" : "none"} className="transition-all duration-300" />
              {wishCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-[9px] font-bold min-w-[16px] h-[16px] rounded-full flex items-center justify-center px-1 leading-none">
                  {wishCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              href="/panier"
              className="relative flex items-center gap-2 text-white/65 hover:text-gold transition-colors duration-200"
              aria-label={`Panier — ${itemCount} article${itemCount > 1 ? "s" : ""}`}
            >
              <ShoppingBag
                size={scrolled ? 18 : 20}
                strokeWidth={1.5}
                className="transition-all duration-300"
              />
              {itemCount > 0 && (
                <span
                  key={badgeKey}
                  className="animate-badge-bounce absolute -top-2.5 -right-2.5 bg-gold text-black text-[10px] font-bold min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-1 leading-none"
                >
                  {itemCount}
                </span>
              )}
              <span className="hidden sm:inline text-sm tracking-wide">
                Panier
              </span>
            </Link>

            {/* Mobile burger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-white/65 hover:text-gold transition-colors"
              aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {mobileOpen ? (
                <X size={22} />
              ) : (
                <Menu size={22} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-black/98 border-t border-white/8 px-6 py-6 space-y-5 animate-fade-in">
            {/* Mobile search */}
            <button
              onClick={() => { setMobileOpen(false); openSearch(); }}
              className="w-full flex items-center gap-3 bg-white/4 border border-white/8 px-4 py-2.5 text-white/40 text-sm"
            >
              <Search size={14} />
              <span>Rechercher…</span>
            </button>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-white/60 hover:text-gold text-sm tracking-[0.2em] uppercase transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/favoris"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 text-white/60 hover:text-rose-400 text-sm tracking-[0.2em] uppercase transition-colors"
            >
              <Heart size={13} fill={wishCount > 0 ? "currentColor" : "none"} />
              Mes favoris {wishCount > 0 && `(${wishCount})`}
            </Link>
            <div className="border-t border-white/10 pt-5 space-y-3">
              <a
                href="tel:0664045145"
                className="flex items-center gap-2 text-white/35 text-sm hover:text-gold transition-colors"
              >
                <Phone size={13} /> 06 64 04 51 45
              </a>
              <a
                href="mailto:vpsdirect0@gmail.com"
                className="flex items-center gap-2 text-white/35 text-sm hover:text-gold transition-colors"
              >
                <Mail size={13} /> vpsdirect0@gmail.com
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
