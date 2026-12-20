# Requirements — Phase 2: Menu

## Scope
- All types of the class diagram in `src/models/types.ts` (Customer, Table,
  Booking, BookingStatus, PreOrder, OrderItem, MenuItem), so later phases use
  the same names.
- Mock menu data in `src/data/menu.ts`: about 15 dishes in 5 categories, with
  name, category, price in UZS, preparation time in minutes, a short description
  and a photo placeholder.
- Menu screen: dishes grouped by category, with a row of category buttons at
  the top that jump to the category. Each dish row shows photo, name, price in
  UZS and cooking time. Tapping a row opens Dish details.
- Dish details screen: big photo, name, description, price, cooking time.
  The tab bar stays visible; "back" returns to the Menu.

## Decisions
- The category buttons wrap onto two lines instead of scrolling sideways, so
  older guests see every category at once.
- Categories, in this order: Plov & mains, Salads, Soups, Bread & samsa, Drinks & desserts.
- Prices are formatted with a space every 3 digits: `75 000 UZS` (one helper
  `formatUzs` used everywhere).
- Photo placeholder: a big emoji on a saffron tile (see tech stack).
- Quantity and "Add to pre-order" on Dish details come in phase 4, when the
  pre-order exists.
- The Dish details screen lives in the Menu tab stack: `/menu/[id]`.

## Context
- Guests: "I want to see the menu with photos and prices".
- Malika: plov takes 60 minutes — the preparation time is shown to guests so
  they understand why pre-ordering helps.
