# Validation — Phase 1: Home screen

The phase can be merged when all of these hold:

- [x] `npx tsc --noEmit` passes with no errors.
- [x] `npx expo start` starts and the app opens (Expo Go or `w` for web) on the Home tab.
- [x] No example screens or images of the Expo template are left.
- [x] The tab bar shows Home, Menu and My Bookings; the active tab is highlighted.
- [x] Home shows "Silk Road Kitchen", a picture, "Open daily 11:00–23:00",
      a welcome text, and the buttons "Book a table" and "View menu", as in the wireframe.
- [x] Both buttons are at least 56 px high with 18 pt bold text.
- [x] Tapping "View menu" opens the Menu tab; tapping "Book a table" opens the
      Book a table screen with the tab bar still visible and a way back to Home.
