import { ReactNode, createContext, useContext, useState } from 'react';

import { Customer, OrderItem } from '@/models/types';

// The booking the guest is making right now: shared by Book a table,
// Menu, Dish details and Pre-order.

export type Slot = {
  date: string;
  time: string;
  guests: number;
  tableNumber: number;
  customer: Customer;
};

type DraftContextValue = {
  slot: Slot | null;
  items: OrderItem[];
  setSlot: (slot: Slot) => void;
  addItem: (menuItemId: string, quantity: number) => void;
  setQuantity: (menuItemId: string, quantity: number) => void;
  clear: () => void;
};

const DraftContext = createContext<DraftContextValue | null>(null);

export function BookingDraftProvider({ children }: { children: ReactNode }) {
  const [slot, setSlot] = useState<Slot | null>(null);
  const [items, setItems] = useState<OrderItem[]>([]);

  // Adding a dish that is already chosen increases its quantity.
  function addItem(menuItemId: string, quantity: number) {
    setItems((old) => {
      const existing = old.find((i) => i.menuItemId === menuItemId);
      if (existing) {
        return old.map((i) => (i.menuItemId === menuItemId ? { ...i, quantity: i.quantity + quantity } : i));
      }
      return [...old, { menuItemId, quantity }];
    });
  }

  // Quantity 0 removes the dish.
  function setQuantity(menuItemId: string, quantity: number) {
    setItems((old) =>
      quantity <= 0
        ? old.filter((i) => i.menuItemId !== menuItemId)
        : old.map((i) => (i.menuItemId === menuItemId ? { ...i, quantity } : i))
    );
  }

  function clear() {
    setSlot(null);
    setItems([]);
  }

  return (
    <DraftContext.Provider value={{ slot, items, setSlot, addItem, setQuantity, clear }}>{children}</DraftContext.Provider>
  );
}

export function useBookingDraft(): DraftContextValue {
  const value = useContext(DraftContext);
  if (!value) throw new Error('useBookingDraft must be used inside BookingDraftProvider');
  return value;
}
