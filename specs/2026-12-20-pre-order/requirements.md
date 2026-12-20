# Requirements — Phase 4: Pre-order and confirmation

## Scope
- **Booking in progress** (`src/state/booking-draft.tsx`, React Context): the
  chosen slot (date, time, guests, customer, table) and the chosen dishes,
  shared by Book a table, Menu, Dish details and Pre-order.
- **My bookings in memory** (`src/state/bookings.tsx`): the list of the guest's
  bookings, used by the booking service to check free tables. Saving on the
  phone comes in phase 5.
- **Book a table**: on the green card, a big "Continue" button opens Pre-order.
- **Dish details**: quantity − 1 + (1 to 20) and a big "Add to pre-order" button.
  - If a table is already chosen → go to the Pre-order screen.
  - If not → show "✓ Added" and a "Book a table" button.
- **Pre-order screen** (`/home/pre-order`), as in the wireframe:
  - summary card: date, time, guests, table;
  - each chosen dish with − quantity + and its subtotal (quantity 0 removes it);
  - "+ Add dishes from menu" (opens the Menu tab);
  - **Total in UZS**;
  - "The kitchen starts cooking at 18:00, your food is ready at 19:00";
  - a big "Confirm booking" button.
- **Malika's 2-hour rule**: if the booking starts less than 2 hours from now,
  dishes cannot be pre-ordered; the screen says so and the table can still be booked.
- **Confirm** (sequence diagram, steps 13–20): `createBooking` checks the table
  is still free, creates the Booking (status requested) and the PreOrder,
  confirms the booking, sends the pre-order to the kitchen (`sendPreOrder`),
  and returns the booking with its confirmation number.
- **Booking confirmed screen** (`/home/confirmed`): tick, "Your table is
  booked!", confirmation number, summary with dishes and total, buttons
  "My bookings" and "Back to home". No back arrow (the booking is done).

## Decisions
- Model functions (methods of the class diagram) in `src/models/`:
  `subtotal(item)`, `total(preOrder)`, `cookingStartTime(preOrder, time)`,
  `confirm(booking)`, `cancel(booking)`, `canPreOrder(date, time)`.
- `cookingStartTime` = booking time − the longest `prepTime` of the chosen dishes.
- A booking without dishes is allowed (a booking has 0..1 pre-order); then no
  pre-order is created and nothing is sent to the kitchen.
- Confirmation numbers: `SRK-` and a 4-digit number, starting at 1001.
- The kitchen is simulated: `sendPreOrder` keeps the order in a list and logs
  every dish with its quantity and the start time (what Malika asked for).

## Context
- User flow: Pre-order → Menu → Dish details → Pre-order (twice) → Confirm → Booking confirmed.
- Class diagram: Booking ◆ 0..1 PreOrder ◆ 1..* OrderItem — 1 MenuItem.
