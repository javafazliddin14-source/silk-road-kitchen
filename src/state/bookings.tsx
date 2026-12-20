import { ReactNode, createContext, useContext, useState } from 'react';

import { Booking } from '@/models/types';

// The guest's own bookings (in memory for now; saved on the phone in phase 5).

type BookingsContextValue = {
  bookings: Booking[];
  addBooking: (booking: Booking) => void;
  updateBooking: (booking: Booking) => void;
};

const BookingsContext = createContext<BookingsContextValue | null>(null);

export function BookingsProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);

  function addBooking(booking: Booking) {
    setBookings((old) => [...old, booking]);
  }

  function updateBooking(booking: Booking) {
    setBookings((old) => old.map((b) => (b.id === booking.id ? booking : b)));
  }

  return (
    <BookingsContext.Provider value={{ bookings, addBooking, updateBooking }}>{children}</BookingsContext.Provider>
  );
}

export function useBookings(): BookingsContextValue {
  const value = useContext(BookingsContext);
  if (!value) throw new Error('useBookings must be used inside BookingsProvider');
  return value;
}
