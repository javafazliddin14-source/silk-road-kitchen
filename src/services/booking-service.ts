import { TABLES } from '@/data/tables';
import { BOOKING_LENGTH_MINUTES, TIME_SLOTS, isInPast, toMinutes } from '@/models/time';
import { Booking, Table } from '@/models/types';

// The BookingService of the sequence diagram.

// Table.isFree(date, time): no other booking of this table on that date
// starts less than 2 hours before or after `time`.
export function isTableFree(table: Table, date: string, time: string, bookings: Booking[]): boolean {
  return bookings
    .filter((b) => b.tableNumber === table.number && b.date === date && b.status !== 'cancelled')
    .every((b) => Math.abs(toMinutes(b.time) - toMinutes(time)) >= BOOKING_LENGTH_MINUTES);
}

// The smallest free table with enough seats, or null.
export function findFreeTable(date: string, time: string, guests: number, bookings: Booking[]): Table | null {
  const bigEnough = TABLES.filter((t) => t.seats >= guests).sort((a, b) => a.seats - b.seats);
  for (const table of bigEnough) {
    if (isTableFree(table, date, time, bookings)) {
      return table;
    }
  }
  return null;
}

// Up to `count` other times on the same date that have a free table,
// the closest to the wanted time first; returned in time order.
export function suggestTimes(
  date: string,
  time: string,
  guests: number,
  bookings: Booking[],
  count = 2
): string[] {
  const wanted = toMinutes(time);
  return TIME_SLOTS.filter((slot) => slot !== time && !isInPast(date, slot))
    .filter((slot) => findFreeTable(date, slot, guests, bookings) !== null)
    .sort((a, b) => Math.abs(toMinutes(a) - wanted) - Math.abs(toMinutes(b) - wanted))
    .slice(0, count)
    .sort((a, b) => toMinutes(a) - toMinutes(b));
}
