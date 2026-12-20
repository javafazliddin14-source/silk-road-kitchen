# Validation — Phase 4: Pre-order and confirmation

- [x] `npx tsc --noEmit` passes.
- [x] Book a table → Friday 25 Dec, 19:00, 4 guests → "Continue" opens Pre-order with "Fri 25 Dec · 19:00 · 4 guests · Table 5".
- [x] "+ Add dishes from menu" → Wedding plov → quantity 1 → "Add to pre-order" returns to Pre-order with 1 × Wedding plov, 75 000 UZS.
- [x] The same with Achichuk, quantity 2 → the list shows 2 × Achichuk, 40 000 UZS, and **Total 115 000 UZS**.
- [x] The screen says the kitchen starts cooking at **18:00** (19:00 − 60 min).
- [x] − on a dish lowers its quantity; at 0 the dish disappears and the total changes.
- [x] "Confirm booking" opens Booking confirmed with a number like SRK-1001, the dishes and the total, and no back arrow.
- [x] After confirming, booking Friday 19:00 for 4 guests again gives table 6 (table 5 is now taken).
- [x] A booking for a time less than 2 hours from now shows the 2-hour message and can be confirmed without dishes.
- [x] Adding a dish from the Menu before choosing a table shows "✓ Added" and a "Book a table" button.
