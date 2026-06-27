"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { formatIDR, WA_BASE } from "@/lib/data";

export type CartItem = { id: number; name: string; price: number; qty: number };

interface CartCtx {
  items: CartItem[];
  add: (item: { id: number; name: string; price: number }) => void;
  remove: (id: number) => void;
  clear: () => void;
  total: number;
  count: number;
  sendToWA: () => void;
}

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const add = useCallback((item: { id: number; name: string; price: number }) => {
    setItems((prev) => {
      const existing = prev.find((x) => x.id === item.id);
      if (existing) return prev.map((x) => x.id === item.id ? { ...x, qty: x.qty + 1 } : x);
      return [...prev, { ...item, qty: 1 }];
    });
  }, []);

  const remove = useCallback((id: number) => {
    setItems((prev) => {
      const existing = prev.find((x) => x.id === id);
      if (!existing) return prev;
      if (existing.qty <= 1) return prev.filter((x) => x.id !== id);
      return prev.map((x) => x.id === id ? { ...x, qty: x.qty - 1 } : x);
    });
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const total = items.reduce((s, x) => s + x.price * x.qty, 0);
  const count = items.reduce((s, x) => s + x.qty, 0);

  const sendToWA = useCallback(() => {
    if (items.length === 0) return;
    const lines = items.map((x) => `• ${x.name} x${x.qty} = ${formatIDR(x.price * x.qty)}`).join("\n");
    const msg = `Halo CoffeeBar, saya mau pesan:\n${lines}\n\nTotal: ${formatIDR(total)}\n\nMohon konfirmasi ya, terima kasih!`;
    window.open(`${WA_BASE}${encodeURIComponent(msg)}`, "_blank");
  }, [items, total]);

  return (
    <Ctx.Provider value={{ items, add, remove, clear, total, count, sendToWA }}>
      {children}
    </Ctx.Provider>
  );
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be inside CartProvider");
  return ctx;
}
