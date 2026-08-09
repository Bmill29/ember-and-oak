'use client';

import { useEffect, useRef, useState } from 'react';
import { useCart } from '@/components/CartProvider';

export default function AddToCartButton({
  id,
  label = 'Add',
  full = false,
}: {
  id: string;
  label?: string;
  full?: boolean;
}) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleClick = () => {
    add(id);
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1400);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
        full ? 'w-full' : ''
      } ${
        added
          ? 'bg-sage text-cream'
          : 'border border-espresso/20 text-espresso hover:border-ember hover:bg-ember hover:text-cream'
      }`}
    >
      {added ? 'Added ✓' : label}
    </button>
  );
}
