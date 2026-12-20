# Requirements — Phase 3: Book a table

## Scope
- Mock data for the restaurant's 10 tables (`src/data/tables.ts`) and for the
  bookings of other guests on busy evenings (`src/data/busy-slots.ts`).
- Booking service (`src/services/booking-service.ts`), following the sequence
  diagram, steps 1–9:
  - `isTableFree(table, date, time, bookings)` — the `isFree` method of `Table`
  - `findFreeTable(date, time, guests, bookings)` — the smallest free table with enough seats
  - `suggestTimes(date, time, guests, bookings)` — the 2 free times closest to the wanted time
- Book a table screen (`/home/book`): date, time, number of guests, name and
  phone, and a big "Find a table" button.
- After "Find a table" (the decision of the user flow):
  - **table free** → a green card: "Table 5 is free — Fri 25 Dec at 19:00, 4 guests";
  - **no free table** → a red card: "No free table at 19:00" with the 2 suggested
    times as big buttons; tapping one selects that time and checks again.

## Decisions
- Tables: 1–2 have 2 seats, 3–6 have 4 seats, 7–8 have 6 seats, 9–10 have 8 seats.
  So a booking is for 1 to 8 guests.
- Dates: today and the next 6 days, as buttons "Sun 20 Dec". Times: every full
  hour 12:00–21:00. Times that are already past today are not shown.
- A booking holds its table for 2 hours (see business rules in the tech stack).
- Simulated busy evenings (so the "no free table" branch can be tested):
  every **Saturday at 19:00 all tables** are taken; every **Friday at 19:00
  tables 3 and 4** are taken (so a group of 4 gets table 5, as in our user flow).
- Name and phone are asked here, because the booking is made by a `Customer`.
  The phone needs at least 9 digits. Errors are shown in red under the button.
- The "Continue" step to the pre-order comes in phase 4.

## Context
- User flow: Book a table → decision "Table free at 19:00?".
- Sequence diagram: `chooseSlot` → `findFreeTable` → `isFree` per table → alt [table found] / [no free table] → `suggestTimes`.
