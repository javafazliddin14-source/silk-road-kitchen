import { TABLES } from '@/data/tables';
import { dayOfWeek } from '@/models/time';
import { Booking } from '@/models/types';

// Simulated bookings of other guests, because we have no server yet.
// Every Saturday at 19:00 all tables are taken; every Friday at 19:00
// tables 3 and 4 are taken.
export function otherGuestsBookings(dates: string[]): Booking[] {
  const bookings: Booking[] = [];
  for (const date of dates) {
    const day = dayOfWeek(date);
    let tableNumbers: number[] = [];
    if (day === 6) tableNumbers = TABLES.map((t) => t.number);
    if (day === 5) tableNumbers = [3, 4];

    for (const tableNumber of tableNumbers) {
      bookings.push({
        id: `other-${date}-${tableNumber}`,
        confirmationNo: '',
        customer: { name: 'Other guest', phone: '' },
        tableNumber,
        date,
        time: '19:00',
        guests: 4,
        status: 'confirmed',
      });
    }
  }
  return bookings;
}
