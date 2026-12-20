import { findMenuItem } from '@/data/menu';
import { cookingStartTime } from '@/models/pre-order';
import { Booking } from '@/models/types';

// The Kitchen of the sequence diagram (simulated: no server yet).
// Malika wants each dish with its quantity and the time to start cooking.

export type KitchenOrder = {
  confirmationNo: string;
  date: string;
  bookingTime: string;
  startCookingAt: string;
  dishes: { name: string; quantity: number }[];
};

export const kitchenOrders: KitchenOrder[] = [];

export function sendPreOrder(booking: Booking): 'accepted' {
  if (!booking.preOrder) return 'accepted';

  const order: KitchenOrder = {
    confirmationNo: booking.confirmationNo,
    date: booking.date,
    bookingTime: booking.time,
    startCookingAt: cookingStartTime(booking.preOrder, booking.time),
    dishes: booking.preOrder.items.map((item) => ({
      name: findMenuItem(item.menuItemId)?.name ?? item.menuItemId,
      quantity: item.quantity,
    })),
  };
  kitchenOrders.push(order);
  console.log('Kitchen received a pre-order:', order);
  return 'accepted';
}
