"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from "react";
import type { Product } from "@/lib/products";

export interface CartItem extends Product {
  quantite: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (ref: string) => void;
  updateQuantity: (ref: string, quantite: number) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
  fraisPort: number;
  totalFinal: number;
  flaconGratuit: number; // nombre de flacons gratuits à attribuer
}

const CartContext = createContext<CartContextType | null>(null);
const STORAGE_KEY = "vpsdirect_cart";

function calcFraisPort(total: number): number {
  return total >= 140 ? 0 : 10;
}

function calcFlaconGratuit(count: number): number {
  return Math.floor(count / 11);
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate depuis localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setItems(JSON.parse(stored));
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  // Persiste dans localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items, hydrated]);

  const addToCart = useCallback((product: Product) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.ref === product.ref);
      if (existing) {
        return prev.map((item) =>
          item.ref === product.ref
            ? { ...item, quantite: item.quantite + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantite: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((ref: string) => {
    setItems((prev) => prev.filter((item) => item.ref !== ref));
  }, []);

  const updateQuantity = useCallback((ref: string, quantite: number) => {
    if (quantite <= 0) {
      setItems((prev) => prev.filter((item) => item.ref !== ref));
    } else {
      setItems((prev) =>
        prev.map((item) =>
          item.ref === ref ? { ...item, quantite } : item
        )
      );
    }
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const total = items.reduce(
    (sum, item) => sum + item.prix * item.quantite,
    0
  );
  const itemCount = items.reduce((sum, item) => sum + item.quantite, 0);
  const fraisPort = calcFraisPort(total);
  const totalFinal = total + fraisPort;
  const flaconGratuit = calcFlaconGratuit(itemCount);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        total,
        itemCount,
        fraisPort,
        totalFinal,
        flaconGratuit,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextType {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
