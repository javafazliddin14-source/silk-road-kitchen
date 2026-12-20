# Plan — Phase 5: My Bookings

1. **Saving**
   1. Install `@react-native-async-storage/async-storage`.
   2. `src/state/bookings.tsx`: load the list when the app starts, save it after every change; add `cancelBooking(id)`.
2. **My Bookings screen** (`src/app/(tabs)/bookings/index.tsx`)
   1. Sort: upcoming first, then past and cancelled.
   2. `BookingCard` with status, and the cancel button with a second confirmation.
   3. Empty state and "Book another table".
3. **Check**: `npx tsc --noEmit`; book, reload the app, cancel, book the same slot again.
