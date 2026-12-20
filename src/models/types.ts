// The data model, following the class diagram in docs/uml/.
// Dates are strings 'YYYY-MM-DD' and times 'HH:MM', so they are easy to save.

export type Customer = {
  name: string;
  phone: string;
};

export type Table = {
  number: number;
  seats: number;
};

export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

export type MenuItem = {
  id: string;
  name: string;
  category: string;
  price: number; // in UZS
  prepTime: number; // in minutes
  description: string;
  photo: string; // emoji placeholder until we have real photos
};

export type OrderItem = {
  menuItemId: string;
  quantity: number;
};

export type PreOrder = {
  createdAt: string; // ISO date and time
  items: OrderItem[]; // one or more
};

export type Booking = {
  id: string;
  confirmationNo: string; // for example 'SRK-1042'
  customer: Customer;
  tableNumber: number;
  date: string; // 'YYYY-MM-DD'
  time: string; // 'HH:MM'
  guests: number;
  status: BookingStatus;
  preOrder?: PreOrder; // at most one
};
