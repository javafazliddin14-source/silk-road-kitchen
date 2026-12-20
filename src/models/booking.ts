import { Booking } from '@/models/types';

// Methods of Booking from the class diagram. They return a new Booking,
// because React state must not be changed in place.

export function confirm(booking: Booking): Booking {
  return { ...booking, status: 'confirmed' };
}

export function cancel(booking: Booking): Booking {
  return { ...booking, status: 'cancelled' };
}
