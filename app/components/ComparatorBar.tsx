"use client";

import { useComparator } from "@/app/context/ComparatorContext";
import Link from "next/link";
import { X, BarChart2 } from "lucide-react";
import FlaconIcon from "./FlaconIcon";

export default function ComparatorBar() {
  const { items, remove, clear, count } = useComparator();

  if (count === 0) return null;

  return (
    <div className="comparator-bar">
      <div className="flex items-center gap-3 flex-wrap justify-between">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-white/40 text-xs tracking-wider uppercase shrink-0">
            Comparer ({count}/3)
          </span>
          {items.map(p => (
            <div key={p.ref} className="flex items-center gap-2 bg-white/5 border border-white/10 px-2 py-1">
              <div className="w-7 h-7 flex items-center justify-center shrink-0">
                <FlaconIcon genre={p.genre} productRef={p.ref} size={24} />
              </div>
              <span className="text-cream text-xs max-w-[100px] truncate">{p.nom}</span>
              <button
                onClick={() => remove(p.ref)}
                className="text-white/30 hover:text-white/70 transition-colors ml-1"
                aria-label={`Retirer ${p.nom}`}
              >
                <X size={11} />
              </button>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={clear}
            className="text-white/25 hover:text-white/50 text-xs transition-colors"
          >
            Vider
          </button>
          <Link
            href="/comparer"
            className={`flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-wider uppercase transition-colors duration-200 ${
              count >= 2
                ? "bg-gold text-black hover:bg-gold-light"
                : "bg-white/10 text-white/40 cursor-not-allowed"
            }`}
            onClick={e => count < 2 && e.preventDefault()}
          >
            <BarChart2 size={13} />
            Comparer
          </Link>
        </div>
      </div>
    </div>
  );
}
