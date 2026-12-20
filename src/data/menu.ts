import { MenuItem } from '@/models/types';

// Mock menu of Silk Road Kitchen (prices in UZS, preparation time in minutes).

export const CATEGORIES = ['Plov & mains', 'Salads', 'Soups', 'Bread & samsa', 'Drinks & desserts'];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'wedding-plov',
    name: 'Wedding plov',
    category: 'Plov & mains',
    price: 75000,
    prepTime: 60,
    description: 'Tashkent wedding plov with lamb, yellow carrots, chickpeas, raisins and quail eggs, cooked in a kazan.',
    photo: '🍛',
  },
  {
    id: 'samarkand-plov',
    name: 'Samarkand plov',
    category: 'Plov & mains',
    price: 70000,
    prepTime: 60,
    description: 'Layered plov with beef, golden carrots and garlic, served with a fresh salad.',
    photo: '🍚',
  },
  {
    id: 'lagman',
    name: 'Lagman',
    category: 'Plov & mains',
    price: 45000,
    prepTime: 25,
    description: 'Hand-pulled noodles with beef, peppers and vegetables in a rich sauce.',
    photo: '🍜',
  },
  {
    id: 'manti',
    name: 'Manti (5 pieces)',
    category: 'Plov & mains',
    price: 40000,
    prepTime: 40,
    description: 'Steamed dumplings with lamb and onion, served with sour cream.',
    photo: '🥟',
  },
  {
    id: 'shashlik',
    name: 'Lamb shashlik',
    category: 'Plov & mains',
    price: 35000,
    prepTime: 20,
    description: 'Grilled lamb skewer with onions and fresh herbs.',
    photo: '🍢',
  },
  {
    id: 'achichuk',
    name: 'Achichuk',
    category: 'Salads',
    price: 20000,
    prepTime: 10,
    description: 'Fresh tomatoes and onion with basil — the classic salad for plov.',
    photo: '🍅',
  },
  {
    id: 'tashkent-salad',
    name: 'Tashkent salad',
    category: 'Salads',
    price: 32000,
    prepTime: 15,
    description: 'Green radish, beef, fried onion and egg.',
    photo: '🥗',
  },
  {
    id: 'olivier',
    name: 'Olivier',
    category: 'Salads',
    price: 28000,
    prepTime: 15,
    description: 'Potatoes, chicken, pickles, peas and egg with mayonnaise.',
    photo: '🥔',
  },
  {
    id: 'shurpa',
    name: 'Shurpa',
    category: 'Soups',
    price: 38000,
    prepTime: 45,
    description: 'Clear lamb soup with potatoes, carrots and herbs.',
    photo: '🍲',
  },
  {
    id: 'mastava',
    name: 'Mastava',
    category: 'Soups',
    price: 32000,
    prepTime: 30,
    description: 'Thick rice soup with beef and vegetables, served with katyk.',
    photo: '🥣',
  },
  {
    id: 'tandir-non',
    name: 'Tandir non',
    category: 'Bread & samsa',
    price: 6000,
    prepTime: 10,
    description: 'Round bread baked in a clay tandir oven.',
    photo: '🫓',
  },
  {
    id: 'samsa',
    name: 'Tandir samsa',
    category: 'Bread & samsa',
    price: 12000,
    prepTime: 30,
    description: 'Flaky pastry with lamb and onion, baked in the tandir.',
    photo: '🥐',
  },
  {
    id: 'green-tea',
    name: 'Green tea (pot)',
    category: 'Drinks & desserts',
    price: 10000,
    prepTime: 5,
    description: 'A pot of green tea for the whole table.',
    photo: '🍵',
  },
  {
    id: 'compote',
    name: 'Fruit compote (1 L)',
    category: 'Drinks & desserts',
    price: 15000,
    prepTime: 5,
    description: 'Home-made compote of dried apricots and cherries.',
    photo: '🍹',
  },
  {
    id: 'chak-chak',
    name: 'Chak-chak',
    category: 'Drinks & desserts',
    price: 18000,
    prepTime: 5,
    description: 'Sweet fried dough with honey.',
    photo: '🍯',
  },
];

export function findMenuItem(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function itemsInCategory(category: string): MenuItem[] {
  return MENU_ITEMS.filter((item) => item.category === category);
}
