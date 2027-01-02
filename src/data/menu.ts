import heroSourdoughLoavesImg from '../assets/images/hero_sourdough_loaves_1798632745245.jpg';
import heroButtercreamCakeImg from '../assets/images/hero_buttercream_cake_1798632746568.jpg';
import customBerryCakeImg from '../assets/images/custom_berry_cake_1798632745359.jpg';
import menuSourdoughLoafImg from '../assets/images/menu_sourdough_loaf_1798881845468.jpg';
import menuAlmondCroissantImg from '../assets/images/menu_almond_croissant_1798632745225.jpg';
import menuOliveFocacciaImg from '../assets/images/menu_olive_focaccia_1798632746202.jpg';
import menuPistachioBunImg from '../assets/images/menu_pistachio_bun_1798881844458.jpg';
import menuCountryRyeImg from '../assets/images/menu_country_rye_1798881845300.jpg';
import menuFigDanishImg from '../assets/images/menu_fig_danish_1798881845604.jpg';
import menuLemonTartImg from '../assets/images/menu_lemon_tart_1798632746902.jpg';
import menuBrownButterCookieImg from '../assets/images/menu_brown_butter_cookie_1798881845534.jpg';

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
    url: heroSourdoughLoavesImg,
    alt: 'Two golden artisan sourdough loaves resting on warm natural linen in morning sunlight',
  },
  buttercreamCake: {
    url: heroButtercreamCakeImg,
    alt: 'White textured buttercream cake with dried botanicals on a ceramic pedestal alongside a flaky croissant in morning light',
  },
  customBerryCake: {
    url: customBerryCakeImg,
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
    imageUrl: menuSourdoughLoafImg,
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
    imageUrl: menuAlmondCroissantImg,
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
    imageUrl: menuOliveFocacciaImg,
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
    imageUrl: menuPistachioBunImg,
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
    imageUrl: menuCountryRyeImg,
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
    imageUrl: menuFigDanishImg,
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
    imageUrl: menuLemonTartImg,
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
    imageUrl: menuBrownButterCookieImg,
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
