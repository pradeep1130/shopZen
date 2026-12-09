import { createContext, useContext, useEffect, useState } from "react";
import { Product } from "../types";

interface WishCtx {
  wishlist: Product[];
  toggle: (product: Product) => void;
  has: (id: number) => boolean;
}

const WishlistContext = createContext<WishCtx>({ wishlist: [], toggle: () => {}, has: () => false });

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try { return JSON.parse(localStorage.getItem("shopx_wish") || "[]"); } catch { return []; }
  });

  useEffect(() => { localStorage.setItem("shopx_wish", JSON.stringify(wishlist)); }, [wishlist]);

  const toggle = (product: Product) =>
    setWishlist(w => w.find(i => i.id === product.id) ? w.filter(i => i.id !== product.id) : [...w, product]);

  const has = (id: number) => wishlist.some(i => i.id === id);

  return <WishlistContext.Provider value={{ wishlist, toggle, has }}>{children}</WishlistContext.Provider>;
}

export const useWishlist = () => useContext(WishlistContext);
