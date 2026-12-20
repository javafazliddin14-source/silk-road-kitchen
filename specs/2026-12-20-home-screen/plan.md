# Plan — Phase 1: Home screen

1. **Clean the template**
   1. Run `npm run reset-project` (delete the example), remove the
      `reset-project` script from `package.json`.
   2. Set the app name to "Silk Road Kitchen" and the light theme in `app.json`.
2. **Theme and shared components**
   1. `src/constants/theme.ts`: colours, font sizes, spacing.
   2. `src/components/big-button.tsx`: the big button (primary and secondary).
   3. `src/components/screen.tsx`: a scrolling screen with the cream background.
3. **Navigation**
   1. `src/app/_layout.tsx`: root stack, redirect `/` to the Home tab.
   2. `src/app/(tabs)/_layout.tsx`: tab bar Home, Menu, My Bookings.
   3. One stack per tab: `home/_layout.tsx`, `menu/_layout.tsx`, `bookings/_layout.tsx`.
4. **Screens**
   1. Home screen (`home/index.tsx`) as in the wireframe.
   2. Placeholders: Menu, My Bookings, Book a table.
5. **Check**: `npx tsc --noEmit`, open the app on the web and on the phone.
