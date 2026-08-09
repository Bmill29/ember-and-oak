// ---------------------------------------------------------------------------
// Everything a client would want to change about their own info lives here —
// name, address, hours, socials. No component hardcodes these.
// ---------------------------------------------------------------------------

export const SITE = {
  name: 'Ember & Oak',
  fullName: 'Ember & Oak Coffee',
  tagline: 'Small-batch roastery & neighborhood cafe',
  city: 'Buffalo, NY',
  address: {
    street: '214 Larkin Street',
    cityState: 'Buffalo, NY 14210',
  },
  phone: '(716) 555-0142',
  phoneHref: 'tel:+17165550142',
  email: 'hello@emberandoak.coffee',
  instagram: '@emberandoakcoffee',
  founded: 2016,
} as const;

export interface HoursRow {
  days: string;
  open: string;
  close: string;
}

export const HOURS: HoursRow[] = [
  { days: 'Monday – Friday', open: '6:30am', close: '5:00pm' },
  { days: 'Saturday', open: '7:00am', close: '4:00pm' },
  { days: 'Sunday', open: '7:00am', close: '2:00pm' },
];

/** Pickup windows offered at checkout. Kept static so the demo is deterministic. */
export const PICKUP_TIMES = [
  'ASAP (about 12 min)',
  'In 30 minutes',
  'In 45 minutes',
  'In 1 hour',
  'Tomorrow, 7:30am',
  'Tomorrow, 8:30am',
];

export interface Testimonial {
  quote: string;
  name: string;
  detail: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'The Larkin blend ruined every other cup for me. I pre-order on my walk over and it is on the counter when I get there.',
    name: 'Dana R.',
    detail: 'Regular since 2019',
  },
  {
    quote:
      'Genuinely the best cortado in the city, and the only cafe where the staff remembers my kid’s name.',
    name: 'Marcus T.',
    detail: 'Neighbor, two blocks down',
  },
  {
    quote:
      'We switched our whole office to their subscription. Fresh bags every other Friday, zero effort.',
    name: 'Priya S.',
    detail: 'Office manager, Seneca St.',
  },
];
