// ---------------------------------------------------------------------------
// The full menu. Adding an item here adds it to the menu page and makes it
// orderable on the order page — nothing else to wire up.
// ---------------------------------------------------------------------------

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  /** Optional badge shown on the card, e.g. "Seasonal". */
  badge?: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  blurb: string;
  items: MenuItem[];
}

export const MENU: MenuCategory[] = [
  {
    id: 'espresso',
    name: 'Espresso',
    blurb: 'Pulled on a two-group La Marzocco, dialed in every morning.',
    items: [
      {
        id: 'espresso',
        name: 'Espresso',
        description: 'Two ounces of the Larkin blend. Chocolate, toasted almond, dried cherry.',
        price: 3.25,
      },
      {
        id: 'cortado',
        name: 'Cortado',
        description: 'Equal parts espresso and steamed whole milk. Our most-ordered drink.',
        price: 4.5,
        badge: 'House favorite',
      },
      {
        id: 'cappuccino',
        name: 'Cappuccino',
        description: 'Six ounces, properly foamed, no syrup hiding in it.',
        price: 4.75,
      },
      {
        id: 'latte',
        name: 'Latte',
        description: 'Twelve ounces. Oat, whole, or skim at no charge.',
        price: 5.25,
      },
      {
        id: 'maple-oat-latte',
        name: 'Maple Oat Latte',
        description: 'Local maple syrup from Eden Valley, oat milk, cinnamon on top.',
        price: 5.95,
        badge: 'Seasonal',
      },
      {
        id: 'americano',
        name: 'Americano',
        description: 'Double shot, hot water, served short or long.',
        price: 3.75,
      },
    ],
  },
  {
    id: 'brew',
    name: 'Brew & Batch',
    blurb: 'Rotating single origins, ground to order.',
    items: [
      {
        id: 'drip',
        name: 'Batch Brew',
        description: 'Whatever we are excited about that week. Ask and we will tell you too much about it.',
        price: 3.0,
      },
      {
        id: 'pourover',
        name: 'Pour Over',
        description: 'Single origin, brewed one cup at a time. Give us four minutes.',
        price: 5.5,
      },
      {
        id: 'cold-brew',
        name: 'Cold Brew',
        description: 'Eighteen-hour steep, served over a big cube.',
        price: 4.95,
      },
      {
        id: 'nitro',
        name: 'Nitro Cold Brew',
        description: 'On tap, no sugar, deceptively creamy.',
        price: 5.75,
      },
    ],
  },
  {
    id: 'not-coffee',
    name: 'Not Coffee',
    blurb: 'For the one person in the group who does not want coffee.',
    items: [
      {
        id: 'matcha',
        name: 'Matcha Latte',
        description: 'Ceremonial grade, whisked, lightly sweetened.',
        price: 5.5,
      },
      {
        id: 'chai',
        name: 'Masala Chai',
        description: 'Steeped in house with cardamom, ginger, and black pepper.',
        price: 4.95,
      },
      {
        id: 'hot-chocolate',
        name: 'Drinking Chocolate',
        description: 'Dark chocolate melted into steamed milk. Not a powder.',
        price: 4.75,
      },
      {
        id: 'tea',
        name: 'Loose Leaf Tea',
        description: 'Six varieties on the shelf. Pick one, we will steep it right.',
        price: 3.5,
      },
    ],
  },
  {
    id: 'kitchen',
    name: 'From the Kitchen',
    blurb: 'Baked here every morning. When it is gone, it is gone.',
    items: [
      {
        id: 'croissant',
        name: 'Butter Croissant',
        description: 'Laminated over three days. Worth the counter crumbs.',
        price: 4.25,
      },
      {
        id: 'egg-sandwich',
        name: 'Egg & Cheddar Sandwich',
        description: 'Soft scramble, aged cheddar, chili crisp, on a milk bun.',
        price: 8.5,
        badge: 'Sells out',
      },
      {
        id: 'avocado-toast',
        name: 'Avocado Toast',
        description: 'Country sourdough, lemon, flaky salt, a lot of olive oil.',
        price: 9.0,
      },
      {
        id: 'banana-bread',
        name: 'Brown Butter Banana Bread',
        description: 'Thick cut, griddled in butter on request.',
        price: 4.5,
      },
      {
        id: 'granola',
        name: 'Yogurt & Granola',
        description: 'Whole milk yogurt, maple granola, whatever fruit is good.',
        price: 7.25,
      },
    ],
  },
  {
    id: 'beans',
    name: 'Beans to Take Home',
    blurb: '12oz bags, roasted Tuesdays and Fridays.',
    items: [
      {
        id: 'larkin-blend',
        name: 'Larkin Blend — 12oz',
        description: 'Our everyday espresso. Brazil and Colombia, medium roast.',
        price: 17.0,
      },
      {
        id: 'ethiopia',
        name: 'Ethiopia Guji — 12oz',
        description: 'Washed, floral, bright. Best as a pour over.',
        price: 21.0,
      },
      {
        id: 'decaf',
        name: 'Night Shift Decaf — 12oz',
        description: 'Sugarcane decaf from Colombia. Tastes like coffee, promise.',
        price: 18.0,
      },
    ],
  },
];

/** Flat lookup used by the cart so it can resolve an id back to an item. */
export const MENU_ITEMS: MenuItem[] = MENU.flatMap((category) => category.items);

export function findItem(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

/** Shown on the home page as "what to get if you are new here". */
export const FEATURED_IDS = ['cortado', 'maple-oat-latte', 'egg-sandwich'];
