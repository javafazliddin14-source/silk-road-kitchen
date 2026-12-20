import AsyncStorage from '@react-native-async-storage/async-storage';
import { ReactNode, createContext, useContext, useEffect, useState } from 'react';

import { cancel } from '@/models/booking';
import { Booking } from '@/models/types';

// The guest's own bookings, saved on the phone with AsyncStorage.

const STORAGE_KEY = 'silk-road-kitchen/bookings';

type BookingsContextValue = {
  bookings: Booking[];
  loaded: boolean;
  addBooking: (booking: Booking) => void;
  cancelBooking: (id: string) => void;
};

const BookingsContext = createContext<BookingsContextValue | null>(null);

export function BookingsProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Load the saved bookings once, when the app starts.
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((json) => {
        if (json) setBookings(JSON.parse(json));
      })
      .catch((error) => console.warn('Could not load bookings', error))
      .finally(() => setLoaded(true));
  }, []);

  // Save after every change (but not before the saved list is loaded).
  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(bookings)).catch((error) =>
      console.warn('Could not save bookings', error)
    );
  }, [bookings, loaded]);

  function addBooking(booking: Booking) {
    setBookings((old) => [...old, booking]);
  }

  function cancelBooking(id: string) {
    setBookings((old) => old.map((b) => (b.id === id ? cancel(b) : b)));
  }

  return (
    <BookingsContext.Provider value={{ bookings, loaded, addBooking, cancelBooking }}>
      {children}
    </BookingsContext.Provider>
  );
}

export function useBookings(): BookingsContextValue {
  const value = useContext(BookingsContext);
  if (!value) throw new Error('useBookings must be used inside BookingsProvider');
  return value;
}
