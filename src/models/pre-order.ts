import { findMenuItem } from '@/data/menu';
import { fromMinutes, toDateTime, toMinutes } from '@/models/time';
import { OrderItem, PreOrder } from '@/models/types';

// Methods of OrderItem and PreOrder from the class diagram.

// Pre-orders must reach the kitchen at least 2 hours before the booking (Malika).
export const PRE_ORDER_HOURS_BEFORE = 2;

// OrderItem.subtotal(): quantity × price of the menu item
export function subtotal(item: OrderItem): number {
  const menuItem = findMenuItem(item.menuItemId);
  return menuItem ? menuItem.price * item.quantity : 0;
}

// PreOrder.total(): the sum of all subtotals
export function total(preOrder: PreOrder): number {
  return preOrder.items.reduce((sum, item) => sum + subtotal(item), 0);
}

// PreOrder.cookingStartTime(): booking time minus the longest preparation time
export function cookingStartTime(preOrder: PreOrder, bookingTime: string): string {
  const longest = Math.max(0, ...preOrder.items.map((item) => findMenuItem(item.menuItemId)?.prepTime ?? 0));
  return fromMinutes(toMinutes(bookingTime) - longest);
}

// True if the booking starts at least 2 hours from now.
export function canPreOrder(date: string, time: string, now: Date = new Date()): boolean {
  const hoursLeft = (toDateTime(date, time).getTime() - now.getTime()) / (60 * 60 * 1000);
  return hoursLeft >= PRE_ORDER_HOURS_BEFORE;
}
