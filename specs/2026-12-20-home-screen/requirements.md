# Requirements — Phase 1: Home screen

## Scope
- Remove the example code of the Expo template.
- Shared theme: brand colours and big font sizes (see `specs/tech-stack.md`).
- Tab bar with three tabs: **Home**, **Menu**, **My Bookings**, visible on every
  screen inside a tab.
- Home screen as in `docs/wireframes/`: restaurant name, a picture, opening
  hours, a short welcome text, and two big buttons "Book a table" and "View menu".
- Menu and My Bookings tabs show a simple placeholder ("coming soon") until
  phases 2 and 5.

## Decisions
- JS tabs from `expo-router/js-tabs` (not native tabs), so the tab bar looks
  the same on Android, iPhone and web, and we can make the labels big (14 pt).
- Each tab has its own stack (`src/app/(tabs)/home`, `menu`, `bookings`), so
  later screens (Dish details, Book a table, Pre-order…) keep the tab bar.
- Tab icons are emoji (🏠 🍽️ 📅): no icon library is in the tech stack.
- The picture on Home is a coloured tile with a large plov emoji until the
  restaurant gives us a photo.
- "Book a table" goes to the Book a table screen: until phase 3 that screen is
  a placeholder. "View menu" switches to the Menu tab.
- Light theme only (`userInterfaceStyle: light`): one colour scheme is easier
  to keep readable for older guests.

## Context
- Aziza: "big buttons, few steps" → buttons at least 56 px high, 18 pt bold text.
- Opening hours: daily 11:00–23:00.
