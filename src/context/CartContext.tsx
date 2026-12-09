import { createContext, useContext, useEffect, useState } from "react";
import { CartItem, Product } from "../types";

interface CartCtx {
  cart: CartItem[];
  add: (product: Product) => void;
  remove: (id: number) => void;
  update: (id: number, qty: number) => void;
  clear: () => void;
  total: number;
  count: number;
}

const CartContext = createContext<CartCtx>({ cart: [], add: () => {}, remove: () => {}, update: () => {}, clear: () => {}, total: 0, count: 0 });

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try { return JSON.parse(localStorage.getItem("shopx_cart") || "[]"); } catch { return []; }
  });

  useEffect(() => { localStorage.setItem("shopx_cart", JSON.stringify(cart)); }, [cart]);

  const add = (product: Product) => setCart(c => {
    const existing = c.find(i => i.id === product.id);
    return existing ? c.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i) : [...c, { ...product, qty: 1 }];
  });

  const remove = (id: number) => setCart(c => c.filter(i => i.id !== id));

  const update = (id: number, qty: number) => setCart(c =>
    qty < 1 ? c.filter(i => i.id !== id) : c.map(i => i.id === id ? { ...i, qty } : i)
  );

  const clear = () => setCart([]);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  return <CartContext.Provider value={{ cart, add, remove, update, clear, total, count }}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
