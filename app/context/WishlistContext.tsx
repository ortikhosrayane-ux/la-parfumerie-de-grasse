"use client";

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";

interface WishlistContextType {
  wishlist: string[]; // product refs
  toggle: (ref: string) => void;
  isWished: (ref: string) => boolean;
  count: number;
}

const WishlistContext = createContext<WishlistContextType>({
  wishlist: [],
  toggle: () => {},
  isWished: () => false,
  count: 0,
});

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("vpsd_wishlist");
      if (stored) setWishlist(JSON.parse(stored));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem("vpsd_wishlist", JSON.stringify(wishlist));
    }
  }, [wishlist, hydrated]);

  const toggle = useCallback((ref: string) => {
    setWishlist(prev =>
      prev.includes(ref) ? prev.filter(r => r !== ref) : [...prev, ref]
    );
  }, []);

  const isWished = useCallback((ref: string) => wishlist.includes(ref), [wishlist]);

  return (
    <WishlistContext.Provider value={{ wishlist, toggle, isWished, count: wishlist.length }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
