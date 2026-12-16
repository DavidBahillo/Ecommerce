import { CartItem, OrderTotals } from './cart';

export type ShippingAddress = {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
};

export type Order = OrderTotals & {
  id: string;
  userId: string;
  userEmail: string;
  items: CartItem[];
  shippingAddress: ShippingAddress;
  placedAt: string;
  paymentStatus: 'success' | 'pending' | 'failed';
};
