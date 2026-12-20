# Plan — Phase 3: Book a table

1. **Date and time helpers** (`src/models/time.ts`): `nextDays`, `formatDate`,
   `TIME_SLOTS`, `toMinutes`, `isInPast`.
2. **Mock data**: `src/data/tables.ts` (`TABLES`), `src/data/busy-slots.ts`
   (`otherGuestsBookings(dates)`).
3. **Booking service** (`src/services/booking-service.ts`): `isTableFree`,
   `findFreeTable`, `suggestTimes`.
4. **Shared components**: `Chip` (selectable round button), `Stepper` (− value +),
   `TextField` (label + big input).
5. **Book a table screen** (`src/app/(tabs)/home/book.tsx`)
   1. Date, time, guests, name, phone.
   2. Input checks and error messages.
   3. "Find a table": green card or red card with suggested times.
6. **Check**: `npx tsc --noEmit`; try Friday 19:00 for 4 guests and Saturday 19:00 for 4 guests.
