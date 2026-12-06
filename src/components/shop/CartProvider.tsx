"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { getProduct } from "@/lib/products";
import { Icon } from "@/components/ui/Icon";

export type CartItem = { slug: string; variant?: string; qty: number };

type CartCtx = {
  items: CartItem[];
  count: number;
  subtotal: number;
  ready: boolean;
  add: (item: CartItem) => void;
  setQty: (slug: string, variant: string | undefined, qty: number) => void;
  remove: (slug: string, variant?: string) => void;
  clear: () => void;
  unitPrice: (item: CartItem) => number;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "merat-panier-v1";

export const unitPriceOf = (item: CartItem) => {
  const p = getProduct(item.slug);
  if (!p) return 0;
  return p.variants?.find((v) => v.label === item.variant)?.price ?? p.price;
};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState<{ name: string; id: number } | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems((JSON.parse(raw) as CartItem[]).filter((i) => getProduct(i.slug)));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(items));
  }, [items, ready]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const add = useCallback((item: CartItem) => {
    setItems((prev) => {
      const i = prev.findIndex((p) => p.slug === item.slug && p.variant === item.variant);
      if (i === -1) return [...prev, item];
      const next = [...prev];
      next[i] = { ...next[i], qty: Math.min(10, next[i].qty + item.qty) };
      return next;
    });
    const p = getProduct(item.slug);
    setToast({ name: `${p?.name ?? "Article"}${item.variant ? ` · ${item.variant}` : ""}`, id: Date.now() });
  }, []);

  const setQty = useCallback((slug: string, variant: string | undefined, qty: number) => {
    setItems((prev) =>
      prev
        .map((p) => (p.slug === slug && p.variant === variant ? { ...p, qty: Math.max(0, Math.min(10, qty)) } : p))
        .filter((p) => p.qty > 0),
    );
  }, []);

  const remove = useCallback((slug: string, variant?: string) => {
    setItems((prev) => prev.filter((p) => !(p.slug === slug && p.variant === variant)));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartCtx>(
    () => ({
      items,
      ready,
      count: items.reduce((s, i) => s + i.qty, 0),
      subtotal: items.reduce((s, i) => s + unitPriceOf(i) * i.qty, 0),
      add,
      setQty,
      remove,
      clear,
      unitPrice: unitPriceOf,
    }),
    [items, ready, add, setQty, remove, clear],
  );

  return (
    <Ctx.Provider value={value}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-[70] lg:bottom-5 flex justify-center px-4">
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ y: 24, opacity: 0, filter: "blur(6px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: 16, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="pointer-events-auto flex items-center gap-4 rounded-full bg-ink py-2 pl-5 pr-2 text-sm text-paper shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)]"
            >
              <Icon name="check" size={18} className="text-brand" />
              <span className="max-w-[46vw] truncate">{toast.name} ajouté au panier</span>
              <Link href="/panier" className="rounded-full bg-paper px-4 py-2 text-ink transition hover:bg-white">
                Voir le panier
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Ctx.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart doit être utilisé dans <CartProvider>");
  return ctx;
};
