import Link from 'next/link';
import { HOURS, SITE } from '@/config/site';

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-espresso/10 bg-espresso text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl font-semibold">{SITE.fullName}</p>
          <p className="mt-3 text-sm text-cream/60">{SITE.tagline}</p>
          <p className="mt-4 text-sm text-cream/60">
            Roasting in {SITE.city} since {SITE.founded}.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-ember-light">Visit</p>
          <p className="mt-3 text-sm text-cream/70">{SITE.address.street}</p>
          <p className="text-sm text-cream/70">{SITE.address.cityState}</p>
          <a
            href={SITE.phoneHref}
            className="mt-3 block text-sm text-cream/70 underline-offset-4 hover:text-ember-light hover:underline"
          >
            {SITE.phone}
          </a>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-ember-light">Hours</p>
          <ul className="mt-3 space-y-1.5 text-sm text-cream/70">
            {HOURS.map((row) => (
              <li key={row.days}>
                {row.days}
                <br />
                <span className="text-cream/50">
                  {row.open} – {row.close}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-ember-light">Explore</p>
          <ul className="mt-3 space-y-2 text-sm text-cream/70">
            <li>
              <Link href="/menu" className="underline-offset-4 hover:text-ember-light hover:underline">
                Full menu
              </Link>
            </li>
            <li>
              <Link href="/order" className="underline-offset-4 hover:text-ember-light hover:underline">
                Order ahead
              </Link>
            </li>
            <li>
              <a
                href={`mailto:${SITE.email}`}
                className="underline-offset-4 hover:text-ember-light hover:underline"
              >
                {SITE.email}
              </a>
            </li>
            <li className="text-cream/50">{SITE.instagram}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10 px-5 py-6 text-center text-xs text-cream/40">
        <p>
          Fictional demo business. Site built by{' '}
          <a
            href="https://trywebble.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cream/70 underline underline-offset-4 hover:text-ember-light"
          >
            Webble
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
