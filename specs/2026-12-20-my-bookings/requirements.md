# Requirements — Phase 5: My Bookings

## Scope
- Save the guest's bookings on the phone with AsyncStorage, so they are still
  there after the app is closed and opened again.
- My Bookings tab: one card per booking with date, time, guests, table,
  confirmation number, status (CONFIRMED / CANCELLED), dishes and total.
- Upcoming bookings first (soonest at the top), then past and cancelled ones.
- "Cancel booking" on every upcoming confirmed booking. To avoid mistakes,
  the first tap asks "Cancel this booking?" with "Yes, cancel" and "No, keep it".
- A cancelled booking frees its table (the free-table check ignores cancelled bookings).
- No bookings yet → "You have no bookings yet" and a "Book a table" button.
- A "Book another table" button under the list.

## Decisions
- Library: `@react-native-async-storage/async-storage` (version from the Expo SDK),
  as decided in `specs/tech-stack.md`.
- One storage key: `silk-road-kitchen/bookings`, a JSON list of `Booking`.
- No pop-up dialogs (`Alert`): they do not work the same on the web; the
  confirmation is shown inside the card.
- The `cancel()` method of the class diagram (`src/models/booking.ts`) changes the status.

## Context
- Guests: "know for sure that my table is booked".
- Owner: fewer no-shows — a guest who cannot come can cancel, and the table is free again.
