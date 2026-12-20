# Plan — Phase 2: Menu

1. **Data model**
   1. `src/models/types.ts` with every type of the class diagram.
   2. `src/models/money.ts`: `formatUzs(amount)`.
2. **Mock data**
   1. `src/data/menu.ts`: `CATEGORIES`, `MENU_ITEMS`, `findMenuItem(id)`.
3. **Menu screen** (`src/app/(tabs)/menu/index.tsx`)
   1. Category buttons at the top.
   2. A section per category with a `DishRow` component (`src/components/dish-row.tsx`).
4. **Dish details screen** (`src/app/(tabs)/menu/[id].tsx`)
   1. Photo, name, description, price, cooking time; title in the header.
   2. A friendly message if the dish id does not exist.
5. **Check**: `npx tsc --noEmit`, open Menu and two dishes in the app.
