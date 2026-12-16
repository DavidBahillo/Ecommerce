import { Product } from './products';
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE, TAX_RATE } from './policies';

export { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE, TAX_RATE };

/** What is persisted: a reference to the product, never a copy of it. */
export type CartLine = {
  productId: number;
  quantity: number;
};

/** A cart line resolved against the current catalog, used by the views. */
export type CartItem = {
  product: Product;
  quantity: number;
};

export type OrderTotals = {
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
};

const roundCents = (value: number) => Math.round(value * 100) / 100;

/** Single place where money is calculated: cart, checkout and the placed order all use it. */
export function calculateTotals(items: readonly CartItem[]): OrderTotals {
  const subtotal = roundCents(
    items.reduce((acc, item) => acc + item.product.price * item.quantity, 0),
  );
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const tax = roundCents(subtotal * TAX_RATE);
  const total = roundCents(subtotal + shipping + tax);
  return { subtotal, shipping, tax, total };
}
