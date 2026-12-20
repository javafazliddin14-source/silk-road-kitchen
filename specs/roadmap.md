# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own. They follow the user flow in `docs/wireframes/` and the
class and sequence diagrams in `docs/uml/`.

## Phase 1 — Home screen  ✅
- [x] Remove the example code of the Expo template (`npm run reset-project`)
- [x] Brand colours and big font sizes in `src/constants/theme.ts`
- [x] Tab bar with Home, Menu and My Bookings
- [x] Home screen as in `docs/wireframes/`: restaurant name, photo, opening
      hours, "Book a table" and "View menu" buttons

## Phase 2 — Menu  ✅
- [x] Types from the class diagram in `src/models/types.ts`
- [x] Mock data for menu items, following the `MenuItem` class
- [x] Menu screen grouped by category, with photo, name and price in UZS
- [x] Dish details screen: photo, description, price, cooking time

## Phase 3 — Book a table  ✅
- [x] Mock data for the restaurant's tables and for busy evenings (`Table` class)
- [x] Booking service: `isFree`, `findFreeTable`, `suggestTimes` (sequence diagram, steps 1–9)
- [x] Book a table screen: date (next 7 days), time, number of guests, name and phone
- [x] "Find a table": show the free table, or "no free table" with other free times (decision in the user flow)

## Phase 4 — Pre-order and confirmation  ✅
- [x] Booking in progress shared between screens (React Context)
- [x] Dish details: quantity − / + and "Add to pre-order"
- [x] Pre-order screen: chosen dishes, quantities, total in UZS, time the kitchen starts cooking; the 2-hour rule
- [x] Confirm: create the booking and the pre-order, send the pre-order to the kitchen, get a confirmation number (sequence diagram, steps 13–20)
- [x] Booking confirmed screen

## Phase 5 — My Bookings  ✅
- [x] Save bookings on the phone with AsyncStorage
- [x] My Bookings screen: one card per booking with date, time, guests, table, status, dishes and total
- [x] Cancel a booking (with a second tap to make sure)

Later (not planned yet): real photos of the dishes, a server with real tables
and bookings, a kitchen screen for Malika, SMS reminders, Uzbek and Russian
translations, online payment, reviews, loyalty points.
