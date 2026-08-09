'use client';

import { useState } from 'react';
import { SITE } from '@/config/site';

/**
 * Stands in for the "Email Automation" add-on: a signup that immediately fires
 * a welcome email. Nothing is actually sent here — the confirmation shows the
 * message a real subscriber would receive.
 */
export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.includes('@')) return;
    setSubmitted(true);
  };

  return (
    <div className="rounded-3xl border border-espresso/10 bg-cream-deep p-8 sm:p-10">
      {submitted ? (
        <div className="animate-rise">
          <p className="text-xs font-semibold uppercase tracking-widest text-ember">
            Welcome email sent
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold">You&apos;re on the list.</h3>
          <p className="mt-2 text-sm text-espresso-soft">
            An automatic welcome email just went out to{' '}
            <span className="font-medium text-espresso">{email}</span>.
          </p>

          <div className="mt-6 rounded-2xl border border-espresso/10 bg-cream p-5 text-sm">
            <p className="text-xs uppercase tracking-wider text-espresso-faint">
              From: {SITE.email}
            </p>
            <p className="mt-1 font-display text-lg font-semibold">
              Your first drink is on us ☕
            </p>
            <p className="mt-2 text-espresso-soft">
              Show code <span className="font-mono font-semibold text-ember">OAK-FIRST</span> at the
              counter for a free drink of your choice. We&apos;ll send the new roast list on the
              first Friday of every month — nothing else, ever.
            </p>
          </div>

          <p className="mt-4 text-xs text-espresso-faint">
            Demo note: this is what an automated welcome email looks like. Real installs send it
            through Resend or Mailchimp the second someone subscribes.
          </p>
        </div>
      ) : (
        <>
          <p className="text-xs font-semibold uppercase tracking-widest text-ember">The Roast List</p>
          <h3 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
            New roasts, one email a month.
          </h3>
          <p className="mt-2 max-w-lg text-sm text-espresso-soft">
            Tell us where to send it and we&apos;ll email a code for a free drink on your next
            visit. Unsubscribe in one click, no hard feelings.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-full border border-espresso/15 bg-cream px-5 py-3 text-sm outline-none transition placeholder:text-espresso-faint/70 focus:border-ember"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-cream transition hover:bg-ember"
            >
              Send my code
            </button>
          </form>
        </>
      )}
    </div>
  );
}
