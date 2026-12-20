# Validation — Phase 3: Book a table

- [x] `npx tsc --noEmit` passes.
- [x] Home → "Book a table" opens the screen with 7 date buttons, the time buttons, guests − / + (1 to 8), name and phone.
- [x] Without a name or with a phone shorter than 9 digits, "Find a table" shows a red message and nothing else happens.
- [x] Friday 25 Dec, 19:00, 4 guests → green card "Table 5 is free".
- [x] Saturday 26 Dec, 19:00, 4 guests → red card "No free table at 19:00" with two suggested times (17:00 and 21:00).
- [x] Tapping a suggested time selects it and shows the green card.
- [x] Changing the date, time or guests hides the old result.
- [x] Every button and input is at least 48 px high; main buttons 56 px.
