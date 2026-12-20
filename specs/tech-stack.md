# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early, and the agent writes better code with them |
| Framework | React Native with **Expo** | One codebase for Android and iPhone (Aziza's requirement) |
| Navigation | Expo Router (file-based): JS tabs (`expo-router/js-tabs`) with a stack inside each tab | Comes with the default Expo template; a stack inside a tab keeps the tab bar visible on every screen, as in the wireframes |
| Data | Mock data in TypeScript files in `src/data/`, no server yet | The menu (`menu.ts`) and the restaurant's tables (`tables.ts`) are fixed lists the owner gave us; bookings of other guests are simulated (`busy-slots.ts`) so we can test "no free table" |
| App state | React Context (`src/state/`) | The booking in progress (date, time, guests, dishes) is shared by Book a table, Menu, Dish details and Pre-order; no extra library needed |
| Saving bookings | `@react-native-async-storage/async-storage` on the phone | Bookings must still be there after the app restarts; works on Android, iPhone and web, with no server |
| Styling | React Native `StyleSheet` with shared constants in `src/constants/theme.ts` | Brand colours: deep blue `#0F4C5C` (Uzbek tiles) for main buttons, saffron `#E0A526` for highlights, warm cream `#FBF7F0` background, near-black `#1E1E1E` text. For Aziza's parents: body text 18 pt, buttons at least 56 px high with 18 pt bold text, touch targets at least 48 px, high contrast |
| Photos | A large emoji on a coloured tile, one per dish (field `photo` of `MenuItem`) | Placeholder until the restaurant gives us real photos; the screens already reserve the space for a picture |

## Data model
The data model follows the class diagram in `docs/uml/`. Types live in
`src/models/types.ts`; the methods of the diagram are plain functions next to
them (`src/models/`), because plain objects are easy to save in AsyncStorage.

| Class (diagram) | TypeScript type | Fields | Methods → functions |
|---|---|---|---|
| Customer | `Customer` | `name: string`, `phone: string` | `makeBooking()` → `createBooking()` in the booking service |
| Table | `Table` | `number: number`, `seats: number` | `isFree(date, time)` → `isTableFree(table, date, time, bookings)` |
| Booking | `Booking` | `id`, `confirmationNo`, `customer: Customer`, `tableNumber`, `date: string` (YYYY-MM-DD), `time: string` (HH:MM), `guests: number`, `status: BookingStatus`, `preOrder?: PreOrder` | `confirm()`, `cancel()` |
| BookingStatus | `BookingStatus` | `'requested' \| 'confirmed' \| 'cancelled'` | |
| PreOrder | `PreOrder` | `createdAt: string`, `items: OrderItem[]` (1 or more) | `total()`, `cookingStartTime(bookingTime)` |
| OrderItem | `OrderItem` | `menuItemId: string`, `quantity: number` | `subtotal()` |
| MenuItem | `MenuItem` | `id`, `name`, `category`, `price: number` (UZS), `prepTime: number` (minutes), `description`, `photo` | |

The booking service (`src/services/booking-service.ts`) and the kitchen
(`src/services/kitchen.ts`) follow the sequence diagram: `findFreeTable`,
`suggestTimes`, `createBooking`, `sendPreOrder`.

## Business rules
- Opening hours 11:00–23:00; bookings can start every full hour from 12:00 to 21:00.
- A booking holds its table for 2 hours. A table is free at a time if none of its
  bookings (that are not cancelled) on the same date starts less than 2 hours
  before or after that time.
- The app gives the smallest free table that has enough seats.
- A pre-order is possible only if the booking starts at least 2 hours from now
  (Malika's rule). The kitchen starts cooking at booking time minus the longest
  preparation time of the dishes in the pre-order.
- Prices are whole numbers in UZS and are shown with spaces: `75 000 UZS`.

## Running the app
- `npx expo start`, then scan the QR code with the Expo Go app,
  or press `w` to open the app in a web browser.
- `npx tsc --noEmit` must pass before a task is done.

## What we are not using
- No backend server or database in the first version
- No UI kit or styling library (only `StyleSheet`), no state library (only Context)
- No icon fonts or image files for dishes yet (emoji placeholders)
- No authentication, no payment SDK, no analytics
