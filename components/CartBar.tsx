'use client';

import Link from 'next/link';
import { formatPrice, useCart } from '@/components/CartProvider';

/** Floating "you have things in your cart" bar. Hidden until something is added. */
export default function CartBar() {
  const { count, subtotal, ready } = useCart();

  if (!ready || count === 0) return null;

  return (
    <div className="sticky bottom-4 z-30 mx-auto mt-10 w-full max-w-md px-5">
      <Link
        href="/order"
        className="animate-rise flex items-center justify-between gap-4 rounded-full bg-espresso px-6 py-4 text-cream shadow-xl transition hover:bg-ember"
      >
        <span className="text-sm font-medium">
          {count} {count === 1 ? 'item' : 'items'} · {formatPrice(subtotal)}
        </span>
        <span className="text-sm font-semibold">Review order →</span>
      </Link>
    </div>
  );
}
