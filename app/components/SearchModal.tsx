"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { produits } from "@/lib/products";
import { Search, X, ArrowRight, Command } from "lucide-react";
import FlaconIcon from "./FlaconIcon";

const STATIC_LINKS = [
  { label: "Boutique — Tous les parfums",  href: "/boutique",               icon: "🛍️" },
  { label: "Boutique Homme",               href: "/boutique?genre=homme",   icon: "♂️" },
  { label: "Boutique Femme",               href: "/boutique?genre=femme",   icon: "♀️" },
  { label: "Nouveautés",                   href: "/boutique?genre=nouveautes", icon: "✨" },
  { label: "Guide olfactif — Quiz",        href: "/guide",                  icon: "🧪" },
  { label: "FAQ",                          href: "/faq",                    icon: "❓" },
  { label: "Mon panier",                   href: "/panier",                 icon: "🛒" },
  { label: "Mes favoris",                  href: "/favoris",                icon: "♡" },
  { label: "À propos de VPS DIRECT",      href: "/a-propos",               icon: "🏛️" },
  { label: "Nous contacter",              href: "/contact",                icon: "✉️" },
];

interface SearchResult {
  type: "product" | "link";
  href: string;
  label: string;
  sublabel?: string;
  icon?: string;
  genre?: string;
  ref?: string;
}

export default function SearchModal() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Open on Ctrl+K / Cmd+K
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setOpen(o => !o);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Focus input on open
  useEffect(() => {
    if (open) {
      setQuery("");
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const results: SearchResult[] = query.trim().length === 0
    ? STATIC_LINKS.map(l => ({ type: "link", href: l.href, label: l.label, icon: l.icon }))
    : [
        ...produits
          .filter(p => {
            const q = query.toLowerCase();
            return (
              p.nom.toLowerCase().includes(q) ||
              p.marque.toLowerCase().includes(q) ||
              p.famille.toLowerCase().includes(q) ||
              p.notes.tete.some(n => n.toLowerCase().includes(q)) ||
              p.notes.coeur.some(n => n.toLowerCase().includes(q)) ||
              p.notes.fond.some(n => n.toLowerCase().includes(q))
            );
          })
          .slice(0, 8)
          .map(p => ({
            type: "product" as const,
            href: `/produit/${p.ref}`,
            label: p.nom,
            sublabel: `Inspiré de ${p.marque} · ${p.famille} · ${p.prix} €`,
            genre: p.genre,
            ref: p.ref,
          })),
        ...STATIC_LINKS
          .filter(l => l.label.toLowerCase().includes(query.toLowerCase()))
          .map(l => ({ type: "link" as const, href: l.href, label: l.label, icon: l.icon })),
      ];

  // Clamp selected
  const clampedSelected = Math.min(selected, Math.max(0, results.length - 1));

  const navigate = useCallback((href: string) => {
    setOpen(false);
    router.push(href);
  }, [router]);

  // Keyboard navigation
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowDown") { e.preventDefault(); setSelected(s => Math.min(s + 1, results.length - 1)); }
      if (e.key === "ArrowUp")   { e.preventDefault(); setSelected(s => Math.max(s - 1, 0)); }
      if (e.key === "Enter" && results[clampedSelected]) {
        navigate(results[clampedSelected].href);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, results, clampedSelected, navigate]);

  if (!open) return null;

  return (
    <div
      className="search-modal-overlay"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Recherche"
    >
      <div
        className="search-modal"
        onClick={e => e.stopPropagation()}
      >
        {/* Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/8">
          <Search size={16} className="text-white/35 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => { setQuery(e.target.value); setSelected(0); }}
            placeholder="Rechercher un parfum, une marque, une note…"
            className="flex-1 bg-transparent text-cream text-sm placeholder-white/25 outline-none"
          />
          <div className="flex items-center gap-1 shrink-0">
            <kbd className="search-kbd">Esc</kbd>
          </div>
          <button onClick={() => setOpen(false)} className="text-white/30 hover:text-white/60 transition-colors ml-1">
            <X size={15} />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto py-2">
          {results.length === 0 && (
            <p className="text-center text-white/25 text-sm py-10">
              Aucun résultat pour &ldquo;{query}&rdquo;
            </p>
          )}

          {!query && (
            <p className="px-4 pb-2 text-white/25 text-[10px] tracking-widest uppercase">
              Navigation rapide
            </p>
          )}
          {query && results.some(r => r.type === "product") && (
            <p className="px-4 pb-1 text-white/25 text-[10px] tracking-widest uppercase">Parfums</p>
          )}

          {results.map((r, i) => (
            <button
              key={r.href + i}
              onClick={() => navigate(r.href)}
              onMouseEnter={() => setSelected(i)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                i === clampedSelected ? "bg-white/6" : "hover:bg-white/4"
              }`}
            >
              {/* Icon / flacon */}
              {r.type === "product" && r.genre && r.ref ? (
                <div className="w-8 h-8 flex items-center justify-center shrink-0 bg-black/30">
                  <FlaconIcon genre={r.genre as "homme" | "femme" | "mixte"} productRef={r.ref} size={28} />
                </div>
              ) : (
                <span className="w-8 h-8 flex items-center justify-center text-lg shrink-0">{r.icon}</span>
              )}

              <div className="flex-1 min-w-0">
                <p className={`text-sm truncate ${i === clampedSelected ? "text-cream" : "text-white/65"}`}>
                  {r.label}
                </p>
                {r.sublabel && (
                  <p className="text-white/30 text-xs truncate">{r.sublabel}</p>
                )}
              </div>

              <ArrowRight size={12} className={`shrink-0 transition-opacity ${i === clampedSelected ? "opacity-60 text-gold" : "opacity-0"}`} />
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="border-t border-white/6 px-4 py-2 flex items-center gap-4 text-[10px] text-white/20">
          <span className="flex items-center gap-1"><kbd className="search-kbd">↑↓</kbd> naviguer</span>
          <span className="flex items-center gap-1"><kbd className="search-kbd">↵</kbd> ouvrir</span>
          <span className="flex items-center gap-1 ml-auto">
            <Command size={10} />K pour ouvrir
          </span>
        </div>
      </div>
    </div>
  );
}
