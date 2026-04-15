"use client";

import { useComparator } from "@/app/context/ComparatorContext";
import Link from "next/link";
import { X, Plus } from "lucide-react";
import FlaconIcon from "@/app/components/FlaconIcon";
import { getProductRatings } from "@/lib/reviews";
import type { Product } from "@/lib/products";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="11" height="11" viewBox="0 0 24 24"
             fill={i < Math.round(rating) ? "#C9A84C" : "rgba(201,168,76,0.2)"}>
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </div>
  );
}

const ROW_LABELS = [
  "Flacon",
  "Genre",
  "Famille olfactive",
  "Contenance",
  "Prix",
  "Note",
  "Notes de tête",
  "Notes de cœur",
  "Notes de fond",
  "Description",
];

function getCellValue(product: Product, row: string) {
  const ratings = getProductRatings(product.ref);
  switch (row) {
    case "Flacon":
      return (
        <div className="flex flex-col items-center gap-2">
          <div className="bottle-float bottle-glow">
            <FlaconIcon genre={product.genre} productRef={product.ref} size={80} />
          </div>
          <p className="font-display text-base text-cream font-medium text-center leading-snug">{product.nom}</p>
          <p className="text-gold/60 text-[10px] tracking-wider uppercase">Inspiré de {product.marque}</p>
        </div>
      );
    case "Genre":
      return (
        <span className="capitalize text-sm text-cream">
          {product.genre === "homme" ? "Homme" : product.genre === "femme" ? "Femme" : "Mixte"}
        </span>
      );
    case "Famille olfactive":
      return <span className="text-sm text-white/70">{product.famille}</span>;
    case "Contenance":
      return <span className="text-sm text-white/70">{product.contenance}</span>;
    case "Prix":
      return <span className="font-display text-xl text-gold font-semibold">{product.prix} €</span>;
    case "Note":
      return (
        <div className="flex flex-col items-center gap-1">
          <Stars rating={ratings.average} />
          <span className="text-white/40 text-xs">{ratings.average.toFixed(1)}/5 ({ratings.count} avis)</span>
        </div>
      );
    case "Notes de tête":
      return <span className="text-xs text-amber-300/70">{product.notes.tete.join(", ")}</span>;
    case "Notes de cœur":
      return <span className="text-xs text-rose-300/70">{product.notes.coeur.join(", ")}</span>;
    case "Notes de fond":
      return <span className="text-xs text-purple-300/70">{product.notes.fond.join(", ")}</span>;
    case "Description":
      return <span className="text-xs text-white/45 leading-relaxed">{product.description}</span>;
    default:
      return null;
  }
}

export default function ComparerContent() {
  const { items, remove, clear, count } = useComparator();

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-10 border-b border-white/5 bg-stone-950/30">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-gold text-xs tracking-[0.4em] uppercase mb-2">Analyse comparative</p>
            <h1 className="font-display text-4xl text-cream font-light">
              Comparateur de parfums
            </h1>
          </div>
          {count > 0 && (
            <button
              onClick={clear}
              className="text-white/30 hover:text-white/60 text-sm transition-colors flex items-center gap-1.5"
            >
              <X size={13} /> Tout effacer
            </button>
          )}
        </div>
      </section>

      <section className="py-12 max-w-7xl mx-auto px-6">
        {count === 0 ? (
          <div className="text-center py-24">
            <p className="text-white/25 text-lg mb-3">Aucun parfum sélectionné</p>
            <p className="text-white/18 text-sm mb-8 max-w-sm mx-auto">
              Cliquez sur l&apos;icône <span className="text-blue-400/60">⬛</span> sur les fiches produits pour ajouter des parfums à comparer.
            </p>
            <Link
              href="/boutique"
              className="inline-block bg-gold text-black px-8 py-3.5 text-sm tracking-[0.2em] uppercase font-medium hover:bg-gold-light transition-colors"
            >
              Parcourir la boutique
            </Link>
          </div>
        ) : count === 1 ? (
          <div className="text-center py-16">
            <p className="text-white/40 mb-2">Sélectionnez au moins 2 parfums pour les comparer.</p>
            <Link href="/boutique" className="text-gold/60 hover:text-gold text-sm transition-colors">
              + Ajouter un parfum →
            </Link>
          </div>
        ) : (
          <>
            {/* Comparison table */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse min-w-[480px]">
                <colgroup>
                  <col className="w-32" />
                  {items.map(p => <col key={p.ref} />)}
                  {count < 3 && <col />}
                </colgroup>

                <tbody>
                  {ROW_LABELS.map((rowLabel, ri) => (
                    <tr key={rowLabel} className={ri % 2 === 0 ? "bg-black/15" : "bg-transparent"}>
                      {/* Row label */}
                      <td className="py-4 px-4 text-white/30 text-xs tracking-wider uppercase align-middle border-r border-white/5 w-32 shrink-0">
                        {rowLabel === "Flacon" ? (
                          <div className="flex items-center justify-between">
                            <span />
                            {count > 1 && (
                              <span className="text-[9px] text-white/20 font-normal normal-case tracking-normal">
                                {count} sélectionnés
                              </span>
                            )}
                          </div>
                        ) : rowLabel}
                      </td>

                      {/* Product cells */}
                      {items.map(product => (
                        <td key={product.ref} className="py-4 px-5 align-middle border-r border-white/5 relative">
                          {rowLabel === "Flacon" && (
                            <button
                              onClick={() => remove(product.ref)}
                              className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center text-white/20 hover:text-white/60 hover:bg-white/5 transition-all"
                              aria-label={`Retirer ${product.nom}`}
                            >
                              <X size={11} />
                            </button>
                          )}
                          {getCellValue(product, rowLabel)}
                        </td>
                      ))}

                      {/* Empty slot when < 3 products */}
                      {count < 3 && (
                        <td className="py-4 px-5 align-middle">
                          {rowLabel === "Flacon" && (
                            <Link
                              href="/boutique"
                              className="flex flex-col items-center gap-2 text-white/20 hover:text-gold/60 transition-colors group"
                            >
                              <div className="w-16 h-16 border border-dashed border-white/12 group-hover:border-gold/30 flex items-center justify-center transition-colors">
                                <Plus size={20} />
                              </div>
                              <span className="text-xs">Ajouter</span>
                            </Link>
                          )}
                        </td>
                      )}
                    </tr>
                  ))}

                  {/* CTA row */}
                  <tr>
                    <td className="py-4 px-4 border-r border-white/5" />
                    {items.map(product => (
                      <td key={product.ref} className="py-4 px-5 border-r border-white/5">
                        <Link
                          href={`/produit/${product.ref}`}
                          className="block w-full text-center bg-gold text-black py-2.5 text-xs font-medium tracking-widest uppercase hover:bg-gold-light transition-colors"
                        >
                          Voir le produit
                        </Link>
                      </td>
                    ))}
                    {count < 3 && <td />}
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </>
  );
}
