import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { EcommerceStore } from './ecommerce-store';
import { Toaster } from './services/toaster';
import { summarizeReviews } from './models/products';

describe('EcommerceStore', () => {
  let store: InstanceType<typeof EcommerceStore>;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([]),
        { provide: Toaster, useValue: jasmine.createSpyObj('Toaster', ['success', 'error', 'info']) },
        { provide: MatDialog, useValue: jasmine.createSpyObj('MatDialog', ['open', 'getDialogById']) },
      ],
    });
    store = TestBed.inject(EcommerceStore);
  });

  it('adds a review that updates the derived rating everywhere', () => {
    store.signUp({ name: 'Test Player', email: 'test@example.test', password: 'secret1', dialogId: 'x' });
    store.setProductId('1');
    const before = summarizeReviews(store.selectedProduct()!.reviews);

    expect(store.addReviewToSelectedProduct({ title: 'Solid', comment: 'Works as described.', rating: 1 })).toBeTrue();

    const product = store.products().find((p) => p.id === 1)!;
    const after = summarizeReviews(product.reviews);
    expect(after.count).toBe(before.count + 1);
    expect(after.breakdown.find((row) => row.star === 1)?.count).toBe(1);
    expect(store.selectedProduct()!.reviews.length).toBe(after.count);
  });

  it('refuses a review when nobody is signed in', () => {
    store.setProductId('1');
    expect(store.addReviewToSelectedProduct({ title: 'Nope', comment: 'Should not be saved.', rating: 5 })).toBeFalse();
  });

  it('merges repeated adds into one cart line and skips out-of-stock items', () => {
    const inStock = store.products().find((p) => p.inStock)!;
    const outOfStock = store.products().find((p) => !p.inStock)!;
    store.addToCart(inStock);
    store.addToCart(inStock, 2);
    store.addToCart(outOfStock);
    expect(store.cartItems().length).toBe(1);
    expect(store.cartCount()).toBe(3);
  });

  it('removes a line when its quantity is set below one', () => {
    const product = store.products().find((p) => p.inStock)!;
    store.addToCart(product);
    store.setItemQuantity({ productId: product.id, quantity: 0 });
    expect(store.cartItems().length).toBe(0);
  });

  it('moves only in-stock wishlist items to the cart', () => {
    const inStock = store.products().find((p) => p.inStock)!;
    const outOfStock = store.products().find((p) => !p.inStock)!;
    store.addToWishlist(inStock);
    store.addToWishlist(outOfStock);
    store.addWishlistToCart();
    expect(store.cartItems().map((i) => i.product.id)).toEqual([inStock.id]);
    expect(store.wishlistIds()).toEqual([outOfStock.id]);
  });
});
