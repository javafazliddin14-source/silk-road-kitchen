import { Table } from '@/models/types';

// The 10 tables of Silk Road Kitchen.
export const TABLES: Table[] = [
  { number: 1, seats: 2 },
  { number: 2, seats: 2 },
  { number: 3, seats: 4 },
  { number: 4, seats: 4 },
  { number: 5, seats: 4 },
  { number: 6, seats: 4 },
  { number: 7, seats: 6 },
  { number: 8, seats: 6 },
  { number: 9, seats: 8 },
  { number: 10, seats: 8 },
];

export const MAX_GUESTS = Math.max(...TABLES.map((t) => t.seats));
