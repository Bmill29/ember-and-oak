import type { Metadata } from 'next';
import Link from 'next/link';
import AddToCartButton from '@/components/AddToCartButton';
import CartBar from '@/components/CartBar';
import { MENU } from '@/config/menu';
import { SITE } from '@/config/site';

export const metadata: Metadata = {
  title: `Menu — ${SITE.fullName}`,
  description:
    'Espresso, batch brew, kitchen plates, and retail bags. Everything on the counter menu, orderable ahead.',
};

export default function MenuPage() {
  return (
    <>
      <section className="border-b border-espresso/10 bg-cream-deep">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember">The menu</p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-semibold leading-tight sm:text-6xl">
            Everything on the board.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-espresso-soft">
            Milk alternatives are free. Anything can go iced. If you want it a specific way, tell us
            in the notes at checkout and we&apos;ll make it that way.
          </p>

          <nav className="mt-9 flex flex-wrap gap-2">
            {MENU.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="rounded-full border border-espresso/20 px-4 py-2 text-sm font-medium transition hover:border-ember hover:text-ember"
              >
                {category.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 pb-8">
        {MENU.map((category) => (
          <section key={category.id} id={category.id} className="scroll-mt-24 py-14">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-espresso/15 pb-5">
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">{category.name}</h2>
              <p className="text-sm text-espresso-faint">{category.blurb}</p>
            </div>

            <ul className="mt-2 divide-y divide-espresso/10">
              {category.items.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-6"
                >
                  <div className="min-w-[16rem] flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-xl font-semibold">{item.name}</h3>
                      {item.badge && (
                        <span className="rounded-full bg-ember/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ember">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-espresso-soft">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-5">
                    <span className="font-display text-xl font-semibold">
                      ${item.price.toFixed(2)}
                    </span>
                    <AddToCartButton id={item.id} />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <div className="rounded-3xl border border-espresso/10 bg-cream-deep p-8 text-center sm:p-12">
          <h2 className="font-display text-3xl font-semibold">Ready when you are.</h2>
          <p className="mx-auto mt-3 max-w-md text-espresso-soft">
            Build your order, pick a pickup time, and pay online. Most orders are on the counter in
            about twelve minutes.
          </p>
          <Link
            href="/order"
            className="mt-7 inline-block rounded-full bg-espresso px-7 py-3.5 text-sm font-semibold text-cream transition hover:bg-ember"
          >
            Go to checkout →
          </Link>
        </div>
      </div>

      <CartBar />
    </>
  );
}
