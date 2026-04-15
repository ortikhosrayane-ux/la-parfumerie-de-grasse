"use client";

import { useEffect, useState } from "react";

interface Props {
  productRef: string;
  stockLimite?: boolean;
}

// Generate a deterministic-looking random stock based on ref + day
// Uses sessionStorage to keep stable within a session
function getStock(ref: string): number {
  const key = `vpsd_stock_${ref}`;
  try {
    const stored = sessionStorage.getItem(key);
    if (stored) return parseInt(stored, 10);
  } catch {}

  // Hash ref to get stable-ish base value (3-18 range)
  const hash = ref.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const base = 3 + (hash % 16); // 3–18
  const jitter = Math.floor(Math.random() * 5) - 2; // ±2
  const stock = Math.max(2, Math.min(19, base + jitter));

  try { sessionStorage.setItem(key, String(stock)); } catch {}
  return stock;
}

export default function StockIndicator({ productRef, stockLimite = false }: Props) {
  const [stock, setStock] = useState<number | null>(null);

  useEffect(() => {
    setStock(getStock(productRef));
  }, [productRef]);

  if (stock === null) return null;

  const isVeryLow = stock <= 4;
  const isLow = stock <= 9;

  if (!stockLimite && !isLow) return null; // Only show when relevant

  return (
    <div className={`flex items-center gap-2 text-xs ${isVeryLow ? "text-red-400/80" : "text-amber-400/70"}`}>
      {/* Blinking dot */}
      <span
        className={`w-1.5 h-1.5 rounded-full shrink-0 animate-soft-pulse ${
          isVeryLow ? "bg-red-400" : "bg-amber-400"
        }`}
      />
      {isVeryLow
        ? `Plus que ${stock} en stock — commandez vite !`
        : `Stock limité — ${stock} flacons disponibles`
      }
    </div>
  );
}
