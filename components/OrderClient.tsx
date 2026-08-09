'use client';

import Link from 'next/link';
import { useState } from 'react';
import { formatPrice, useCart } from '@/components/CartProvider';
import { FEATURED_IDS, findItem } from '@/config/menu';
import { PICKUP_TIMES, SITE } from '@/config/site';

const TAX_RATE = 0.0875;
const TIP_OPTIONS = [0, 0.1, 0.15, 0.2];

type PaymentMethod = 'card' | 'apple' | 'google';

interface PlacedOrder {
  number: string;
  name: string;
  email: string;
  pickup: string;
  total: number;
  method: PaymentMethod;
}

const METHOD_LABEL: Record<PaymentMethod, string> = {
  card: 'Visa ending 4242',
  apple: 'Apple Pay',
  google: 'Google Pay',
};

export default function OrderClient() {
  const { lines, subtotal, count, setQty, remove, clear, ready } = useCart();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pickup, setPickup] = useState(PICKUP_TIMES[0]);
  const [notes, setNotes] = useState('');
  const [tipRate, setTipRate] = useState(0.15);
  const [method, setMethod] = useState<PaymentMethod>('card');
  const [processing, setProcessing] = useState(false);
  const [placed, setPlaced] = useState<PlacedOrder | null>(null);

  const tax = subtotal * TAX_RATE;
  const tip = subtotal * tipRate;
  const total = subtotal + tax + tip;

  const handlePay = (event: React.FormEvent) => {
    event.preventDefault();
    if (count === 0 || processing) return;

    setProcessing(true);
    // Stand-in for the round trip to Stripe. A live build swaps this for a real
    // payment intent; everything around it stays the same.
    setTimeout(() => {
      const number = `EO-${Math.floor(1000 + Math.random() * 9000)}`;
      setPlaced({ number, name: name.trim() || 'Guest', email, pickup, total, method });
      setProcessing(false);
      clear();
    }, 1400);
  };

  // ---------------------------------------------------------------- confirmed
  if (placed) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-16">
        <div className="animate-rise rounded-3xl border border-espresso/10 bg-cream-deep p-8 sm:p-12">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sage text-2xl text-cream">
            ✓
          </span>
          <h1 className="mt-6 font-display text-4xl font-semibold">Order {placed.number} is in.</h1>
          <p className="mt-3 text-espresso-soft">
            Thanks, {placed.name}. We&apos;ll have it on the pickup counter at{' '}
            <span className="font-medium text-espresso">{SITE.address.street}</span>.
          </p>

          <dl className="mt-8 space-y-3 border-t border-espresso/10 pt-6 text-sm">
            <div className="flex justify-between">
              <dt className="text-espresso-faint">Pickup</dt>
              <dd className="font-medium">{placed.pickup}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-espresso-faint">Paid with</dt>
              <dd className="font-medium">{METHOD_LABEL[placed.method]}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-espresso-faint">Total</dt>
              <dd className="font-display text-lg font-semibold">{formatPrice(placed.total)}</dd>
            </div>
          </dl>

          <div className="mt-8 rounded-2xl border border-espresso/10 bg-cream p-5 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-ember">
              Confirmation email sent
            </p>
            <p className="mt-2 text-espresso-soft">
              A receipt and pickup reminder went out
              {placed.email ? (
                <>
                  {' '}
                  to <span className="font-medium text-espresso">{placed.email}</span>
                </>
              ) : (
                ' to the email on your account'
              )}
              . We&apos;ll send one more when the barista starts it.
            </p>
          </div>

          <p className="mt-6 text-xs text-espresso-faint">
            Demo note: no card was charged and no payment details were collected. In a live build
            this is a real Stripe charge and a real automated receipt.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/menu"
              className="rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-cream transition hover:bg-ember"
            >
              Order something else
            </Link>
            <button
              type="button"
              onClick={() => setPlaced(null)}
              className="rounded-full border border-espresso/20 px-6 py-3 text-sm font-semibold transition hover:border-ember hover:text-ember"
            >
              Back to checkout
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Cart lives in localStorage, so hold the layout until it has been read —
  // otherwise the first paint flashes an empty cart at returning customers.
  if (!ready) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-24 text-center text-sm text-espresso-faint">
        Loading your order…
      </div>
    );
  }

  // -------------------------------------------------------------------- empty
  if (count === 0) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-20 text-center">
        <h1 className="font-display text-4xl font-semibold">Your cart is empty.</h1>
        <p className="mt-3 text-espresso-soft">
          Start with one of these, or browse the whole menu.
        </p>

        <div className="mt-9 space-y-3 text-left">
          {FEATURED_IDS.map(findItem).map(
            (item) =>
              item && (
                <QuickAdd key={item.id} id={item.id} name={item.name} price={item.price} />
              ),
          )}
        </div>

        <Link
          href="/menu"
          className="mt-9 inline-block rounded-full bg-espresso px-7 py-3.5 text-sm font-semibold text-cream transition hover:bg-ember"
        >
          See the full menu →
        </Link>
      </div>
    );
  }

  // ----------------------------------------------------------------- checkout
  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember">Order ahead</p>
      <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">Your order</h1>

      <form onSubmit={handlePay} className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left: items + details */}
        <div className="space-y-8">
          <section className="rounded-3xl border border-espresso/10 bg-cream-deep p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold">Items</h2>
            <ul className="mt-5 divide-y divide-espresso/10">
              {lines.map((line) => {
                const item = findItem(line.id);
                if (!item) return null;
                return (
                  <li key={line.id} className="flex items-center justify-between gap-4 py-4">
                    <div className="min-w-0">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-espresso-faint">{formatPrice(item.price)} each</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center rounded-full border border-espresso/20">
                        <button
                          type="button"
                          onClick={() => setQty(line.id, line.qty - 1)}
                          className="px-3 py-1.5 text-lg leading-none transition hover:text-ember"
                          aria-label={`Remove one ${item.name}`}
                        >
                          −
                        </button>
                        <span className="w-7 text-center text-sm font-semibold">{line.qty}</span>
                        <button
                          type="button"
                          onClick={() => setQty(line.id, line.qty + 1)}
                          className="px-3 py-1.5 text-lg leading-none transition hover:text-ember"
                          aria-label={`Add one ${item.name}`}
                        >
                          +
                        </button>
                      </div>
                      <span className="w-16 text-right font-semibold">
                        {formatPrice(item.price * line.qty)}
                      </span>
                      <button
                        type="button"
                        onClick={() => remove(line.id)}
                        className="text-xs text-espresso-faint underline underline-offset-4 transition hover:text-ember"
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <Link
              href="/menu"
              className="mt-5 inline-block text-sm font-semibold text-ember underline-offset-4 hover:underline"
            >
              + Add something else
            </Link>
          </section>

          <section className="rounded-3xl border border-espresso/10 bg-cream-deep p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold">Pickup details</h2>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Name on the order">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Alex"
                  className={inputClasses}
                />
              </Field>
              <Field label="Email for the receipt">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className={inputClasses}
                />
              </Field>
            </div>

            <div className="mt-4">
              <Field label="Pickup time">
                <select
                  value={pickup}
                  onChange={(event) => setPickup(event.target.value)}
                  className={inputClasses}
                >
                  {PICKUP_TIMES.map((time) => (
                    <option key={time}>{time}</option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="mt-4">
              <Field label="Notes for the barista (optional)">
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Oat milk, extra hot, no lid"
                  className={`${inputClasses} resize-none`}
                />
              </Field>
            </div>
          </section>

          <section className="rounded-3xl border border-espresso/10 bg-cream-deep p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold">Tip the crew</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {TIP_OPTIONS.map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => setTipRate(rate)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                    tipRate === rate
                      ? 'bg-espresso text-cream'
                      : 'border border-espresso/20 hover:border-ember hover:text-ember'
                  }`}
                >
                  {rate === 0 ? 'No tip' : `${Math.round(rate * 100)}%`}
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Right: payment summary */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl border border-espresso/10 bg-espresso p-6 text-cream sm:p-8">
            <h2 className="font-display text-2xl font-semibold">Payment</h2>

            <div className="mt-5 grid grid-cols-3 gap-2">
              {(['card', 'apple', 'google'] as PaymentMethod[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setMethod(option)}
                  className={`rounded-2xl border px-3 py-3 text-xs font-semibold transition ${
                    method === option
                      ? 'border-ember-light bg-ember/20 text-cream'
                      : 'border-cream/20 text-cream/60 hover:border-cream/40'
                  }`}
                >
                  {option === 'card' ? 'Card' : option === 'apple' ? 'Apple Pay' : 'Google Pay'}
                </button>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-cream/15 bg-cream/5 p-4 text-sm text-cream/70">
              {method === 'card' ? (
                <>
                  <p className="flex items-center justify-between">
                    <span className="font-medium text-cream">•••• •••• •••• 4242</span>
                    <span className="text-xs text-cream/50">12 / 30</span>
                  </p>
                  <p className="mt-2 text-xs">
                    Demo card, shown for illustration. This checkout never asks for or stores real
                    card details.
                  </p>
                </>
              ) : (
                <p className="text-xs">
                  {method === 'apple' ? 'Apple Pay' : 'Google Pay'} sheet opens on a real device.
                  Nothing is charged in this demo.
                </p>
              )}
            </div>

            <dl className="mt-6 space-y-2.5 border-t border-cream/10 pt-6 text-sm">
              <Row label="Subtotal" value={formatPrice(subtotal)} />
              <Row label={`Tax (${(TAX_RATE * 100).toFixed(2)}%)`} value={formatPrice(tax)} />
              <Row label="Tip" value={formatPrice(tip)} />
              <div className="flex items-baseline justify-between border-t border-cream/10 pt-3">
                <dt className="font-medium">Total</dt>
                <dd className="font-display text-3xl font-semibold text-ember-light">
                  {formatPrice(total)}
                </dd>
              </div>
            </dl>

            <button
              type="submit"
              disabled={processing}
              className="mt-7 w-full rounded-full bg-ember px-6 py-4 text-sm font-semibold text-cream transition hover:bg-ember-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {processing ? 'Processing…' : `Pay ${formatPrice(total)}`}
            </button>

            <p className="mt-4 text-center text-xs text-cream/40">
              Pickup at {SITE.address.street} · {pickup}
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}

const inputClasses =
  'w-full rounded-2xl border border-espresso/15 bg-cream px-4 py-3 text-sm outline-none transition placeholder:text-espresso-faint/70 focus:border-ember';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-espresso-faint">
        {label}
      </span>
      {children}
    </label>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-cream/60">{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function QuickAdd({ id, name, price }: { id: string; name: string; price: number }) {
  const { add } = useCart();
  return (
    <button
      type="button"
      onClick={() => add(id)}
      className="flex w-full items-center justify-between rounded-2xl border border-espresso/15 bg-cream-deep px-5 py-4 text-left transition hover:border-ember"
    >
      <span className="font-medium">{name}</span>
      <span className="text-sm text-espresso-faint">{formatPrice(price)} · Add +</span>
    </button>
  );
}
