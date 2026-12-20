// Dates are 'YYYY-MM-DD' strings and times 'HH:MM' strings.

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Bookings can start every full hour from 12:00 to 21:00.
export const TIME_SLOTS = ['12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'];

// A booking holds its table for 2 hours.
export const BOOKING_LENGTH_MINUTES = 120;

function pad(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

export function toDateString(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

// '2026-12-25' -> a Date at midnight, local time
export function parseDate(date: string): Date {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(y, m - 1, d);
}

// Today and the next (count - 1) days.
export function nextDays(count: number, from: Date = new Date()): string[] {
  const days: string[] = [];
  for (let i = 0; i < count; i++) {
    const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i);
    days.push(toDateString(d));
  }
  return days;
}

// '2026-12-25' -> 'Fri 25 Dec'
export function formatDate(date: string): string {
  const d = parseDate(date);
  return `${DAY_NAMES[d.getDay()]} ${d.getDate()} ${MONTH_NAMES[d.getMonth()]}`;
}

// 0 = Sunday … 5 = Friday, 6 = Saturday
export function dayOfWeek(date: string): number {
  return parseDate(date).getDay();
}

// '19:30' -> 1170
export function toMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

// 1170 -> '19:30'
export function fromMinutes(minutes: number): string {
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
}

// The moment a booking starts, as a Date.
export function toDateTime(date: string, time: string): Date {
  const d = parseDate(date);
  d.setMinutes(toMinutes(time));
  return d;
}

export function isInPast(date: string, time: string, now: Date = new Date()): boolean {
  return toDateTime(date, time).getTime() <= now.getTime();
}
