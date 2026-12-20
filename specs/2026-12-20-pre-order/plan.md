# Plan — Phase 4: Pre-order and confirmation

1. **Model functions**
   1. `src/models/pre-order.ts`: `subtotal`, `total`, `cookingStartTime`, `canPreOrder`.
   2. `src/models/booking.ts`: `confirm`, `cancel`.
2. **App state**
   1. `src/state/bookings.tsx`: `BookingsProvider`, `useBookings()` (list, add, update).
   2. `src/state/booking-draft.tsx`: `BookingDraftProvider`, `useBookingDraft()`
      (slot, items, setSlot, addItem, setQuantity, clear).
   3. Wrap the app in both providers in `src/app/_layout.tsx`.
3. **Services**
   1. `src/services/kitchen.ts`: `sendPreOrder`.
   2. `createBooking` in `src/services/booking-service.ts`.
4. **Screens**
   1. Book a table: use my bookings in the free-table check; "Continue" button.
   2. Dish details: quantity and "Add to pre-order".
   3. Pre-order screen.
   4. Booking confirmed screen.
5. **Check**: `npx tsc --noEmit`; walk the whole user flow (4 guests, Friday 19:00, 1 plov, 2 achichuk).
