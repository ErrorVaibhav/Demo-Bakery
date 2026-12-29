export type CategoryId = 'all' | 'loaves' | 'viennoiserie' | 'cakes' | 'cookies';

export interface BakeryItem {
  id: string;
  name: string;
  price: number;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  tastingNotes: string;
  weight: string;
  fermentation: string;
  ingredients: string;
  allergens: string;
  imageUrl: string;
  imageAlt: string;
  badge?: string;
}

export interface CategoryOption {
  id: CategoryId;
  label: string;
}

export const HERO_MEDIA = {
  sourdoughLoaves: {
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrDI_kEic9Kb1qTdvpZefVoiShaWTd7gVEu8N2XaR9zvt3wZ0AXtrYWd3ngYcEe16vYWT907iezbjNITYJpnyhl4Jwl5pcEk95c6IXhRM1-VOaWCeO_9VVIfx2JMP75tE_gSFkvw9VxImwyF6D85tLO_bsxnfQxwIHcNAQA-egWQS9-JUroywSguj7gTgzDH8gaMHbFfwDB_pw6azyjrMNrbW4pz0KThnLHwlDcqzRbwj-ma7x4ik5cStjPCTwgrcA',
    alt: 'Two golden artisan sourdough loaves resting on warm natural linen in morning sunlight',
  },
  buttercreamCake: {
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrCHrk_8EUrYmH0jRxxBVmLL3CmQyiSNthWNyzz3F42oR0t7qNmfF9hIfZvWZUInez1rBfBxCTxDIrrydDDpNpNmoY1RNs9AUi5gtm0Ktza6scIWXKIRvPngGZ-73AAkvrZWJj_0uHV7RYUj_oMqzaMWz8zUN3USAUkxDs7SPyITan5OXOMq0G35V9OeMPo_YDlCwOxa7RydfU3wDtxnXdHCh7WtWDv1ZMZv2huyAUP_YEGhNexxfskQTf2S2QVyDA',
    alt: 'White textured buttercream cake with dried botanicals on a ceramic pedestal alongside a flaky chocolate croissant in morning light',
  },
  customBerryCake: {
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrBTXNbgoRdqsXX8xDLjy2ZzWnhFLPhUCvu7gvNbQ1qNn4akWa-PrRtJyy1e3v38reGDn0nliBW1xl-kFSECyGbyb0VoSwsRZl9mFokm8nnSgr8Ze8z_KRGpLD1SMUSO8GmKenGsIvfVVyDFxV_UJqERJnwE3jdxiC4SykztLHGfbYV0heBh90lV8_b1RO9f91AqIrQvk-2jLLD_E1V-VzWJhVOZMcp1wMWRzLbMm7RzaxDHm94ZJNXI-M6A',
    alt: 'Layered berry naked cake with fresh blackberries and figs on a ceramic stand',
  },
} as const;

export const CATEGORIES: CategoryOption[] = [
  { id: 'all', label: 'ALL BAKES' },
  { id: 'loaves', label: 'SOURDOUGH & LOAVES' },
  { id: 'viennoiserie', label: 'VIENNOISERIE' },
  { id: 'cakes', label: 'CAKES & TARTS' },
  { id: 'cookies', label: 'COOKIES & TREATS' },
];

export const MENU_ITEMS: BakeryItem[] = [
  {
    id: 'artisan-sourdough-loaf',
    name: 'Artisan Sourdough Loaf',
    price: 380,
    category: 'loaves',
    categoryLabel: 'Sourdough & Loaves',
    shortDescription: '36-hour fermented country boule, crisp blistered crust.',
    tastingNotes:
      'Balanced lactic tang with a caramelized mahogany crust, open custardy crumb, and toasted wheat aroma. Best sliced warm with cultured butter.',
    weight: '900 g boule',
    fermentation: '36-hour cold retard',
    ingredients: 'Stone-milled bread flour, whole grain red fife, filtered water, sea salt, wild sourdough levain.',
    allergens: 'Wheat',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBXR3_hPgoKWOMlXNKHPILhIfUGtyemgxnf8vMJ4XQ2VlRN9bWPlgTirie3Fp0Z_7NZb4i4DRehs8R5EasLqXcS86cY8slBVkZukf_SjBQT7HZ4nQUa90GujaPtA69Ltx7OGM9iqA574ga5aeIqMfWsnsEwB7YxspzPgDOOZlVSrApn7tr6iFM7oyIlrQ1_U6DkGqmZS67vilqH2Fo2XN10Ta6wrf0VN2T6rstBsa19Um7pRRNgkEXRiyyMxQ',
    imageAlt: 'Artisan Sourdough Loaf',
    badge: 'House Signature',
  },
  {
    id: 'almond-croissant',
    name: 'Almond Croissant',
    price: 240,
    category: 'viennoiserie',
    categoryLabel: 'Viennoiserie',
    shortDescription: 'Twice-baked cultured butter pastry with almond frangipane.',
    tastingNotes:
      'Twenty-seven honeycomb layers soaked lightly in orange blossom syrup, filled generously with roasted California almond cream and topped with toasted flakes.',
    weight: '130 g pastry',
    fermentation: '3-day lamination',
    ingredients: 'Unbleached pastry flour, grass-fed cultured butter, almond flour, organic eggs, cane sugar, orange blossom water.',
    allergens: 'Wheat, dairy, eggs, tree nuts (almonds)',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBEHgQ81m6ECAgufeThZCQq-y_9IQRoJt3fZPb49RiedzWqBp8vO0x7ys3-bU44bnr3KKmDCsSwbrd-1RgsdjU52Yb-K93IPSz6Is6wjv9TWd3X4tHxYM7tqtKi1_xL-eIxblgNobH98srzXT7g90lBEjbaFxciyFo00bsGcw7-5cbzFOyADOi01KWlFdQb3nYMw9Z8Kpw33SLuTtGoMA-GCz-e73DwalM61-NTDtL_89NadjoOghIyWlIvY-9K',
    imageAlt: 'Almond Croissant',
  },
  {
    id: 'olive-rosemary-focaccia',
    name: 'Olive & Rosemary Focaccia',
    price: 420,
    category: 'loaves',
    categoryLabel: 'Sourdough & Loaves',
    shortDescription: 'Cold-pressed olive oil, Castelvetrano olives, flaky sea salt.',
    tastingNotes:
      'High-hydration sourdough slab baked in extra-virgin olive oil until lacy and crisp underneath, dimpled with buttery green olives and fresh garden rosemary.',
    weight: '750 g slab',
    fermentation: '28-hour bulk & pan proof',
    ingredients: 'Bread flour, extra-virgin olive oil, Castelvetrano olives, fresh rosemary, Maldon sea salt, sourdough levain.',
    allergens: 'Wheat',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrA8EheVNfpOs-hvs456BnC_1uoUQK09kVZD71de1wHbdOFCSk9hy6L9SNay9lKdmM7i-5oU6OXeuVUferMIfVo-Pg22WxYWntmK_ZsgshkeVhLiuBdb28_24tFO187LF6XZT6KCUTRZ7YHs-a2TmEn8DQxUXiFN_eoUKojsXQvmI974MX5__S4ped9hGwS0sJLi6h-gxvU09Lp5NBc4-PnwsPb1gJSZ2diEQ_xkdC9aScBITkGr6eQzWSn5qQQ',
    imageAlt: 'Olive & Rosemary Focaccia',
  },
  {
    id: 'pistachio-cardamom-bun',
    name: 'Pistachio Cardamom Bun',
    price: 220,
    category: 'viennoiserie',
    categoryLabel: 'Viennoiserie',
    shortDescription: 'Braided brioche dough with freshly ground green cardamom.',
    tastingNotes:
      'Hand-knotted Nordic-style bun swirled with mortar-crushed green cardamom pods, brown sugar butter, and roasted Sicilian pistachio crumble.',
    weight: '115 g bun',
    fermentation: '18-hour cold brioche proof',
    ingredients: 'Organic milk, wheat flour, cultured butter, roasted pistachios, green cardamom, pearl sugar, vanilla bean.',
    allergens: 'Wheat, dairy, eggs, tree nuts (pistachios)',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAj2D0y4Io10NLkmS9WPM5fwm3Z8dAakwz23GHJDB59LDrz5X8MIJFJiFAnUmKX06LWMYEqLpEMKuVg1DTJRDC-kCdaqlpE917gyWl8aBoybVFvAv4MMtoS4uMPy-HE-LF3ShURz7EcsLCUGcGkVbQFDP3xMdDx21DcuNPamcFIbHAJCMMkKtkf3QE6ogJ_YtHMtxU0MATznl9B_CafPUSnhCqqmq3smZ8R3b_Y-lN0VM7Jk88DQYQ9IHT_',
    imageAlt: 'Pistachio Cardamom Bun',
  },
  {
    id: 'country-seeded-rye',
    name: 'Country Seeded Rye',
    price: 400,
    category: 'loaves',
    categoryLabel: 'Sourdough & Loaves',
    shortDescription: 'Whole grain dark rye crusted with toasted sesame and flax.',
    tastingNotes:
      'Deeply aromatic and earthy with subtle cocoa notes from stone-ground dark rye. Stays moist for days and pairs naturally with smoked trout or aged cheese.',
    weight: '950 g batard',
    fermentation: '24-hour rye levain fermentation',
    ingredients: 'Whole grain dark rye, heritage wheat flour, toasted sesame seeds, golden flax, sunflower seeds, sea salt.',
    allergens: 'Wheat, rye, sesame',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCgcftC39YAhmFMHYXSTGcKCEbgHxnWyEuulbifiC56JkawokgNEjjl8u3EmBLl1MUrbu7Tdc9A-6-L3LYH4dDBE9MeJ0ZD5u5jIt8D7wPchCGvwrOaQ4CV73xyxW6k9bNU8sXxmHJW9rKOsETcE6zbePGcaxnU0d4Y1BnHLl4RId3I88ll8C2R0JQUYTU3NBoKPwF39SyoetxicgykqxoZh31jSwLbZm0a1T9aYCq0bVEMDzdbTHODWg',
    imageAlt: 'Country Seeded Rye',
  },
  {
    id: 'honey-fig-danish',
    name: 'Honey Fig Danish',
    price: 260,
    category: 'viennoiserie',
    categoryLabel: 'Viennoiserie',
    shortDescription: 'Laminated pastry layered with whipped mascarpone and figs.',
    tastingNotes:
      'Shattering croissant base topped with lightly sweetened lemon-zested mascarpone, jammy Black Mission figs, and warm wildflower honey glaze.',
    weight: '125 g pastry',
    fermentation: '3-day lamination',
    ingredients: 'Cultured butter, wheat flour, mascarpone cheese, fresh Black Mission figs, wildflower honey, thyme.',
    allergens: 'Wheat, dairy, eggs',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAQ9h1QTn4rQdb4Hc8DhOcPJFouo_ijVDsnWguMTSwkXfpItat8Y3F6grlXF7OOONhyq4emYf8-8pbmowe9zw5IIlufsERxFwVprXtYEzdh7C2p_ZmTRpX4_7dU4cE7a4K4IkMieNj4NhJvzjgzkHneRpOe1XUjzM5CINKhl31X2sy_GKkXeIl_owPdgbNh9Sic-gNbzoaXLvWQV2uP7WBdEZoCl13uqLT8vKagRnoRFDLYwAlF-hUGcw',
    imageAlt: 'Honey Fig Danish',
    badge: 'Seasonal',
  },
  {
    id: 'caramelized-lemon-tart',
    name: 'Caramelized Lemon Tart',
    price: 320,
    category: 'cakes',
    categoryLabel: 'Cakes & Tarts',
    shortDescription: 'Meyer lemon curd baked in crisp brown-butter shortcrust.',
    tastingNotes:
      'Silky tart-sweet California Meyer lemon custard finished with a delicate brulee shimmer inside a tender toasted almond pâte sucrée shell.',
    weight: 'Individual 4" tart',
    fermentation: 'Chilled custard set overnight',
    ingredients: 'Fresh Meyer lemon juice and zest, organic egg yolks, cultured butter, cane sugar, pastry flour, vanilla.',
    allergens: 'Wheat, dairy, eggs',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAj178OLgteblzuO73TpIx9kWANw8Ow7SVOv9AapnWmbDN20kJEoCKFHG_PCGi0yTGwHGfaQFAP-k-g6CbM0vZdekHo3ntTSJDlcKQzQyiPYLiw4bXNu4EZm5zjTXFRJAdjurQv1Gbroq3Xzfg9_ne3zCbh7c4QDt3g-RydUvzkrFl2rmASG9jHPXpnJwmNQ6pPysNxSqzIyZPuvthC2D1oK_MV4UvhTz6hHN5gWQr0OFt_yGIURkL5gQ',
    imageAlt: 'Caramelized Lemon Tart',
  },
  {
    id: 'brown-butter-cookie',
    name: 'Brown Butter Cookie',
    price: 180,
    category: 'cookies',
    categoryLabel: 'Cookies & Treats',
    shortDescription: 'Nutty browned butter, 70% dark chocolate, Maldon salt.',
    tastingNotes:
      'Crisp caramelized lace edges with a chewy butterscotch center, hand-chopped single-origin chocolate pools, and crisp finishing sea salt flakes.',
    weight: '110 g cookie',
    fermentation: '48-hour dough rest',
    ingredients: 'Browned cultured butter, 70% dark chocolate feves, dark muscovado sugar, pastry flour, organic egg, Maldon salt.',
    allergens: 'Wheat, dairy, eggs, soy',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDPCJARpIqux5EhQtzzdQ_MUulpcAg0ASqJ_9StDjivIsx-oE580T0ZmyCG9jd_rT1VTq4TDvaD5QgMLKrw2InLFRxbQKgsNkgk7pXber3YY6z9KzS-A0ZosooDsTwy85wxph2j4HNC41QYa7mFbW41mON14r-he4SzRB9KrKNt-Yun4SVQkmyYQFHNvejRyW8198_ck-JBOF4MUlbHQt-WIDlql5U9uulqmSBSiPafXJa4846xz2U40KH2wHNfzFoxPA',
    imageAlt: 'Brown Butter Sea Salt Cookie',
  },
];

export interface CakeSizeOption {
  value: string;
  label: string;
  startingPrice: number;
}

export const CAKE_SIZES: CakeSizeOption[] = [
  { value: '8-10', label: '6" Single Tier (8–10 guests)', startingPrice: 2800 },
  { value: '16-20', label: '8" Classic Tier (16–20 guests)', startingPrice: 4800 },
  { value: '30-40', label: 'Two-Tier Celebration (30–40 guests)', startingPrice: 9500 },
];

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number): string {
  return inrFormatter.format(amount);
}

export const CAKE_FLAVORS = ['Vanilla', 'Chocolate', 'Lemon Berry', 'Pistachio'] as const;
export type CakeFlavor = (typeof CAKE_FLAVORS)[number];

export const PICKUP_SLOTS = [
  '7:30 AM – 8:30 AM',
  '8:30 AM – 10:00 AM',
  '10:00 AM – 12:00 PM',
  '12:00 PM – 2:30 PM',
] as const;

export const BAKERY_INFO = {
  name: "Baker's Loaf",
  hours: 'Wednesday – Sunday · 7:00 AM – 3:00 PM',
  address: '418 Linden Street, San Francisco, CA 94102',
  mapsUrl: 'https://maps.google.com/?q=418+Linden+Street+San+Francisco+CA+94102',
  copyright: "© 2024 Baker's Loaf Artisan Bakery",
} as const;
