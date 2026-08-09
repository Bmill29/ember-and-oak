'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useCart } from '@/components/CartProvider';
import { SITE } from '@/config/site';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/order', label: 'Order Ahead' },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-espresso/10 bg-cream/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-espresso text-sm font-bold text-cream">
            E&amp;O
          </span>
          <span className="font-display text-xl font-semibold tracking-tight">{SITE.name}</span>
        </Link>

        <nav className="hidden items-center gap-8 sm:flex">
          {NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition hover:text-ember ${
                pathname === link.href ? 'text-ember' : 'text-espresso-soft'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/order"
            className="rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-cream transition hover:bg-ember"
          >
            Cart
            {ready && count > 0 && (
              <span className="ml-2 rounded-full bg-ember px-2 py-0.5 text-xs">{count}</span>
            )}
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="flex items-center gap-2 rounded-full border border-espresso/20 px-4 py-2 text-sm font-medium sm:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          Menu
          {ready && count > 0 && (
            <span className="rounded-full bg-ember px-2 py-0.5 text-xs text-cream">{count}</span>
          )}
        </button>
      </div>

      {open && (
        <nav className="border-t border-espresso/10 bg-cream px-5 pb-4 sm:hidden">
          {NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-espresso/5 py-3 text-sm font-medium text-espresso-soft last:border-0"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
