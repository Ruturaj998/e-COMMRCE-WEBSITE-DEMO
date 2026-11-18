"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type CartItem = { variantId: string; productId: string; slug: string; name: string; image: string; size: string; colour: string; price: number; quantity: number; available: number };
type CartContextValue = { items: CartItem[]; count: number; add: (item: CartItem) => void; update: (variantId: string, quantity: number) => void; remove: (variantId: string) => void; clear: () => void };
const CartContext = createContext<CartContextValue | null>(null);
const key = "vastraangan-cart-v2";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => { const frame = requestAnimationFrame(() => { try { setItems(JSON.parse(localStorage.getItem(key) ?? "[]")); } catch { setItems([]); } setHydrated(true); }); return () => cancelAnimationFrame(frame); }, []);
  useEffect(() => { if (hydrated) localStorage.setItem(key, JSON.stringify(items)); }, [items, hydrated]);
  const add = useCallback((item: CartItem) => setItems((current) => {
    const existing = current.find((line) => line.variantId === item.variantId);
    return existing ? current.map((line) => line.variantId === item.variantId ? { ...line, quantity: Math.min(line.quantity + item.quantity, line.available) } : line) : [...current, item];
  }), []);
  const update = useCallback((variantId: string, quantity: number) => setItems((current) => current.map((line) => line.variantId === variantId ? { ...line, quantity: Math.max(1, Math.min(quantity, line.available)) } : line)), []);
  const remove = useCallback((variantId: string) => setItems((current) => current.filter((line) => line.variantId !== variantId)), []);
  const clear = useCallback(() => setItems([]), []);
  const value = useMemo(() => ({ items, count: items.reduce((sum, item) => sum + item.quantity, 0), add, update, remove, clear }), [items, add, update, remove, clear]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() { const context = useContext(CartContext); if (!context) throw new Error("useCart must be used within CartProvider"); return context; }
