"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import type { Product } from "@/lib/products";

const MAX = 3;

interface ComparatorContextType {
  items: Product[];
  add: (p: Product) => void;
  remove: (ref: string) => void;
  has: (ref: string) => boolean;
  clear: () => void;
  count: number;
  isFull: boolean;
}

const ComparatorContext = createContext<ComparatorContextType>({
  items: [], add: () => {}, remove: () => {}, has: () => false, clear: () => {}, count: 0, isFull: false,
});

export function ComparatorProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>([]);

  const add = useCallback((p: Product) => {
    setItems(prev => prev.find(x => x.ref === p.ref) || prev.length >= MAX ? prev : [...prev, p]);
  }, []);

  const remove = useCallback((ref: string) => {
    setItems(prev => prev.filter(x => x.ref !== ref));
  }, []);

  const has = useCallback((ref: string) => items.some(x => x.ref === ref), [items]);
  const clear = useCallback(() => setItems([]), []);

  return (
    <ComparatorContext.Provider value={{ items, add, remove, has, clear, count: items.length, isFull: items.length >= MAX }}>
      {children}
    </ComparatorContext.Provider>
  );
}

export function useComparator() {
  return useContext(ComparatorContext);
}
