# Ember & Oak Coffee — demo build

A fictional cafe and roastery, built as the **Coffee Shop** demo slot on the
Webble sales site. Standalone Next.js 14 app — no backend, no database, no
API keys. Everything runs client-side so it can sit on a free Vercel project
forever.

Matches the questionnaire shown on the Webble demo card: **Food & Beverage ·
3 pages · Online Payments + Email Automation**.

## Pages

| Route    | What it shows                                                              |
| -------- | -------------------------------------------------------------------------- |
| `/`      | Hero, what-we-do, featured drinks, roastery story, testimonials, hours, newsletter |
| `/menu`  | Full menu across 5 categories, every item add-to-cart                       |
| `/order` | Cart, pickup time, tip, mock checkout, order confirmation                   |

## The two add-ons it demonstrates

**Online Payments** — `/order` is a real working cart (quantities, totals,
8.75% tax, tip selector) ending in a simulated card charge and an order
confirmation with an order number. No card details are ever requested or
stored; the card row is a static `•••• 4242` illustration, and both the
checkout and confirmation screens say plainly that nothing is charged. To make
it real, replace the `setTimeout` in `components/OrderClient.tsx` with a Stripe
payment intent — everything around it stays as-is.

**Email Automation** — the newsletter block on the home page swaps to a preview
of the welcome email a subscriber would receive, and checkout shows a
"confirmation email sent" receipt panel. Both are UI stand-ins for a Resend or
Mailchimp trigger.

Cart contents persist in `localStorage` under `ember-oak-cart`, so it survives
page changes and reloads during a demo.

## Running locally

```bash
npm install
npm run dev
```

Opens on `http://localhost:3000`. Run `npm run dev -- --port 3100` to work on
it alongside the Webble sales site.

## Deploying to Vercel

1. Import this repo in Vercel as a new project.
2. Leave **Root Directory** at the repo root — the Next.js app is top-level,
   so Vercel auto-detects the framework and needs no configuration.
3. Deploy. No environment variables; there is nothing to set up.
4. Copy the deployed URL into the Webble sales site: in the `webble` repo, set
   the `coffee-shop` entry in `frontend/config/demos.ts` to that URL and flip
   `isPlaceholder` to `false`.

## Editing the content

- `config/site.ts` — name, address, phone, hours, pickup windows, testimonials.
- `config/menu.ts` — the whole menu. Adding an item to a category puts it on
  the menu page and makes it orderable; `FEATURED_IDS` controls the three
  cards on the home page.
- `tailwind.config.ts` — the cream/espresso/ember palette.

Tax rate and tip presets are the two constants at the top of
`components/OrderClient.tsx`.
