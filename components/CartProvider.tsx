'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { findItem } from '@/config/menu';

export interface CartLine {
  id: string;
  qty: number;
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  /** False until the stored cart has been read, so SSR and first paint agree. */
  ready: boolean;
}

const STORAGE_KEY = 'ember-oak-cart';

const CartContext = createContext<CartContextValue | null>(null);

export default function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  // Restore whatever was in the cart last visit.
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: CartLine[] = JSON.parse(stored);
        // Drop anything that is no longer on the menu.
        setLines(parsed.filter((line) => findItem(line.id) && line.qty > 0));
      }
    } catch {
      // Corrupt or unavailable storage just means an empty cart.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Private-mode storage failures are not worth interrupting an order over.
    }
  }, [lines, ready]);

  const value = useMemo<CartContextValue>(() => {
    const add = (id: string) =>
      setLines((current) => {
        const existing = current.find((line) => line.id === id);
        if (existing) {
          return current.map((line) => (line.id === id ? { ...line, qty: line.qty + 1 } : line));
        }
        return [...current, { id, qty: 1 }];
      });

    const setQty = (id: string, qty: number) =>
      setLines((current) =>
        qty <= 0
          ? current.filter((line) => line.id !== id)
          : current.map((line) => (line.id === id ? { ...line, qty } : line)),
      );

    const remove = (id: string) => setLines((current) => current.filter((line) => line.id !== id));

    const count = lines.reduce((total, line) => total + line.qty, 0);
    const subtotal = lines.reduce((total, line) => {
      const item = findItem(line.id);
      return item ? total + item.price * line.qty : total;
    }, 0);

    return { lines, count, subtotal, add, setQty, remove, clear: () => setLines([]), ready };
  }, [lines, ready]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}

export function formatPrice(value: number) {
  return `$${value.toFixed(2)}`;
}
