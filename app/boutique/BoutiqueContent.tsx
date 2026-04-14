"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/app/components/ProductCard";
import { produits } from "@/lib/products";
import type { Genre } from "@/lib/products";
import { Search, SlidersHorizontal } from "lucide-react";

type GenreFilter = Genre | "tous" | "nouveautes";

const genreLabels: Record<GenreFilter, string> = {
  tous: "Tous",
  homme: "Homme",
  femme: "Femme",
  mixte: "Mixte",
  nouveautes: "Nouveautés",
};

const genreCounts: Record<GenreFilter, number> = {
  tous: produits.length,
  homme: produits.filter((p) => p.genre === "homme").length,
  femme: produits.filter((p) => p.genre === "femme").length,
  mixte: produits.filter((p) => p.genre === "mixte").length,
  nouveautes: produits.filter((p) => p.nouveaute).length,
};

export default function BoutiqueContent() {
  const searchParams = useSearchParams();
  const [genre, setGenre] = useState<GenreFilter>("tous");
  const [search, setSearch] = useState("");
  const [tri, setTri] = useState<"az" | "za" | "marque">("az");

  // Sync genre from URL params
  useEffect(() => {
    const g = searchParams.get("genre") as GenreFilter | null;
    if (g && Object.keys(genreLabels).includes(g)) setGenre(g);
  }, [searchParams]);

  const produitsFiltres = useMemo(() => {
    let list = [...produits];

    if (genre === "nouveautes") list = list.filter((p) => p.nouveaute);
    else if (genre !== "tous") list = list.filter((p) => p.genre === genre);

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.nom.toLowerCase().includes(q) ||
          p.marque.toLowerCase().includes(q) ||
          p.famille.toLowerCase().includes(q) ||
          p.ref.toLowerCase().includes(q)
      );
    }

    if (tri === "az") list.sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
    else if (tri === "za") list.sort((a, b) => b.nom.localeCompare(a.nom, "fr"));
    else if (tri === "marque")
      list.sort((a, b) => a.marque.localeCompare(b.marque, "fr"));

    return list;
  }, [genre, search, tri]);

  return (
    <>
      {/* Header */}
      <section className="relative py-16 bg-black overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <p className="text-gold text-xs tracking-[0.5em] uppercase mb-3">
            VPS DIRECT
          </p>
          <h1 className="font-display text-5xl md:text-6xl text-cream font-light mb-3">
            Notre Boutique
          </h1>
          <p className="text-white/40">
            {produits.length} parfums inspirés · Tous à{" "}
            <strong className="text-gold">28 €</strong> · 100 ml
          </p>
        </div>
      </section>

      {/* Sticky filters */}
      <div className="sticky top-16 z-40 bg-ebony/95 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-3 flex flex-col sm:flex-row items-start sm:items-center gap-3">
          {/* Genre tabs */}
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(genreLabels) as GenreFilter[]).map((g) => (
              <button
                key={g}
                onClick={() => setGenre(g)}
                className={`px-3 py-1.5 text-[11px] tracking-[0.2em] uppercase transition-all duration-200 rounded-sm ${
                  genre === g
                    ? "bg-gold text-black font-semibold"
                    : "text-white/50 hover:text-white border border-white/10 hover:border-white/20"
                }`}
              >
                {genreLabels[g]}
                <span className="ml-1.5 opacity-50">({genreCounts[g]})</span>
              </button>
            ))}
          </div>

          {/* Search + sort */}
          <div className="flex items-center gap-2 ml-auto w-full sm:w-auto">
            <div className="relative flex-1 sm:w-56">
              <Search
                size={13}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Nom, marque, ref…"
                className="w-full bg-stone-950 border border-white/10 text-white placeholder-white/25 pl-8 pr-3 py-2 text-xs focus:outline-none focus:border-gold/40 transition-colors"
              />
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <SlidersHorizontal size={13} className="text-white/30" />
              <select
                value={tri}
                onChange={(e) => setTri(e.target.value as typeof tri)}
                className="bg-stone-950 border border-white/10 text-white/60 text-xs py-2 pl-2 pr-6 focus:outline-none focus:border-gold/40 cursor-pointer"
              >
                <option value="az">A → Z</option>
                <option value="za">Z → A</option>
                <option value="marque">Marque</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Products grid */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        {produitsFiltres.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-5">🔍</p>
            <p className="font-display text-2xl text-white/40 font-light">
              Aucun parfum trouvé
            </p>
            <button
              onClick={() => {
                setGenre("tous");
                setSearch("");
              }}
              className="mt-5 text-gold text-sm tracking-widest uppercase hover:underline"
            >
              Réinitialiser
            </button>
          </div>
        ) : (
          <>
            <p className="text-white/25 text-xs mb-6 tracking-wide">
              {produitsFiltres.length} résultat
              {produitsFiltres.length > 1 ? "s" : ""}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {produitsFiltres.map((p) => (
                <ProductCard key={p.ref} product={p} />
              ))}
            </div>
          </>
        )}
      </section>

      {/* CTA */}
      <div className="border-t border-white/10 bg-stone-950/50 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-white/40 text-sm mb-2">
            Vous ne trouvez pas ce que vous cherchez ?
          </p>
          <a
            href="mailto:vpsdirect0@gmail.com"
            className="text-gold hover:underline text-sm tracking-wide"
          >
            Contactez-nous à vpsdirect0@gmail.com
          </a>
        </div>
      </div>
    </>
  );
}
