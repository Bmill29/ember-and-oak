import Link from 'next/link';
import AddToCartButton from '@/components/AddToCartButton';
import NewsletterSignup from '@/components/NewsletterSignup';
import { FEATURED_IDS, findItem } from '@/config/menu';
import { HOURS, SITE, TESTIMONIALS } from '@/config/site';

const PROMISES = [
  {
    title: 'Roasted three blocks away',
    body: 'Every bag we pour and sell comes off our own drum roaster on Larkin Street, usually within four days of you drinking it.',
  },
  {
    title: 'Order ahead, skip the line',
    body: 'Pay on your phone, pick a time, and walk past the queue. Your name is already on the cup.',
  },
  {
    title: 'A real neighborhood room',
    body: 'Thirty seats, actual outlets, no laptop shaming before noon. Bring your dog, bring your kid.',
  },
];

const STEPS = [
  { step: '01', title: 'Pick your drinks', body: 'Full menu, same prices as the counter.' },
  { step: '02', title: 'Choose a pickup time', body: 'ASAP or scheduled for tomorrow morning.' },
  { step: '03', title: 'Pay online', body: 'Card, Apple Pay, or Google Pay. Receipt by email.' },
];

export default function HomePage() {
  const featured = FEATURED_IDS.map(findItem).filter(Boolean);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-cream via-cream-deep to-cream" />
        <div className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:pt-24">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="animate-rise">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember">
                {SITE.tagline}
              </p>
              <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
                Good coffee,
                <br />
                no waiting
                <span className="text-ember">.</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-espresso-soft">
                We roast in small batches on Larkin Street and pull it into the best cortado in{' '}
                {SITE.city}. Order from your phone and it&apos;s ready when you walk in.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href="/order"
                  className="rounded-full bg-espresso px-7 py-3.5 text-sm font-semibold text-cream transition hover:bg-ember"
                >
                  Order ahead →
                </Link>
                <Link
                  href="/menu"
                  className="rounded-full border border-espresso/20 px-7 py-3.5 text-sm font-semibold transition hover:border-ember hover:text-ember"
                >
                  See the menu
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-espresso-faint">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-sage" />
                  Open today until 5:00pm
                </span>
                <span>{SITE.address.street}</span>
                <a href={SITE.phoneHref} className="underline-offset-4 hover:text-ember hover:underline">
                  {SITE.phone}
                </a>
              </div>
            </div>

            {/* Decorative panel — a menu board rather than a stock photo. */}
            <div className="animate-rise rounded-[2rem] border border-espresso/10 bg-espresso p-8 text-cream shadow-xl sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember-light">
                On bar this week
              </p>
              <ul className="mt-6 space-y-5">
                {[
                  { name: 'Larkin Blend', note: 'Espresso · chocolate, almond, cherry' },
                  { name: 'Ethiopia Guji', note: 'Pour over · peach, jasmine, honey' },
                  { name: 'Night Shift', note: 'Decaf · sugarcane process, Colombia' },
                ].map((row) => (
                  <li key={row.name} className="border-b border-cream/10 pb-5 last:border-0 last:pb-0">
                    <p className="font-display text-2xl font-semibold">{row.name}</p>
                    <p className="mt-1 text-sm text-cream/60">{row.note}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-sm text-cream/50">
                Roasted every Tuesday &amp; Friday. Bags go out the same afternoon.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Promises */}
      <section className="mx-auto max-w-6xl px-5 py-8">
        <div className="grid gap-8 sm:grid-cols-3">
          {PROMISES.map((promise) => (
            <div key={promise.title} className="border-t border-espresso/15 pt-6">
              <h2 className="font-display text-xl font-semibold">{promise.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-espresso-soft">{promise.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember">
              If it&apos;s your first time
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">Get one of these.</h2>
          </div>
          <Link
            href="/menu"
            className="text-sm font-semibold text-ember underline-offset-4 hover:underline"
          >
            View the full menu →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {featured.map((item) => (
            <div
              key={item!.id}
              className="flex h-full flex-col rounded-3xl border border-espresso/10 bg-cream-deep p-7 transition hover:border-ember/40"
            >
              {item!.badge && (
                <span className="w-fit rounded-full bg-ember/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ember">
                  {item!.badge}
                </span>
              )}
              <h3 className="mt-4 font-display text-2xl font-semibold">{item!.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-espresso-soft">
                {item!.description}
              </p>
              <div className="mt-6 flex items-center justify-between">
                <span className="font-display text-xl font-semibold">${item!.price.toFixed(2)}</span>
                <AddToCartButton id={item!.id} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="bg-espresso py-20 text-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember-light">
              Since {SITE.founded}
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold sm:text-5xl">
              One roaster, one room, one street.
            </h2>
            <p className="mt-6 leading-relaxed text-cream/70">
              We started in a garage with a 5-kilo roaster and a very patient landlord. Nine years
              later we&apos;re still on the same block, still roasting to order, still refusing to
              buy coffee we haven&apos;t tasted at the farm level.
            </p>
            <p className="mt-4 leading-relaxed text-cream/70">
              Everything we serve is roasted within a hundred feet of the espresso machine that
              pulls it. That&apos;s the whole trick.
            </p>
            <Link
              href="/menu#beans"
              className="mt-8 inline-block rounded-full border border-cream/25 px-7 py-3.5 text-sm font-semibold transition hover:border-ember-light hover:text-ember-light"
            >
              Take a bag home
            </Link>
          </div>

          <dl className="grid grid-cols-2 gap-6">
            {[
              { value: '4 days', label: 'Average bean freshness at pour' },
              { value: '3', label: 'Farms we buy from directly' },
              { value: '9 yrs', label: 'On Larkin Street' },
              { value: '30', label: 'Seats, and yes there are outlets' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-3xl border border-cream/10 p-7">
                <dt className="font-display text-4xl font-semibold text-ember-light">{stat.value}</dt>
                <dd className="mt-2 text-sm text-cream/60">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* How ordering works */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-4xl font-semibold sm:text-5xl">Ordering ahead takes a minute.</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.step} className="rounded-3xl border border-espresso/10 p-7">
              <span className="font-display text-3xl font-semibold text-ember">{step.step}</span>
              <h3 className="mt-3 font-display text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-espresso-soft">{step.body}</p>
            </div>
          ))}
        </div>
        <Link
          href="/order"
          className="mt-10 inline-block rounded-full bg-espresso px-7 py-3.5 text-sm font-semibold text-cream transition hover:bg-ember"
        >
          Start an order →
        </Link>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="grid gap-6 sm:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="flex h-full flex-col rounded-3xl border border-espresso/10 bg-cream-deep p-7"
            >
              <blockquote className="flex-1 font-display text-lg leading-relaxed">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 text-sm">
                <span className="font-semibold">{testimonial.name}</span>
                <span className="block text-espresso-faint">{testimonial.detail}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Visit + newsletter */}
      <section className="mx-auto max-w-6xl px-5 pb-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-espresso/10 bg-cream-deep p-8 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-ember">Come sit down</p>
            <h3 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
              {SITE.address.street}
            </h3>
            <p className="text-espresso-soft">{SITE.address.cityState}</p>

            <ul className="mt-6 space-y-2 text-sm">
              {HOURS.map((row) => (
                <li key={row.days} className="flex justify-between border-b border-espresso/10 pb-2">
                  <span className="text-espresso-soft">{row.days}</span>
                  <span className="font-medium">
                    {row.open} – {row.close}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href={SITE.phoneHref}
              className="mt-6 inline-block rounded-full border border-espresso/20 px-6 py-3 text-sm font-semibold transition hover:border-ember hover:text-ember"
            >
              Call {SITE.phone}
            </a>
          </div>

          <NewsletterSignup />
        </div>
      </section>
    </>
  );
}
