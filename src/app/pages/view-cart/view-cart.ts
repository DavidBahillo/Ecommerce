import { Component, computed, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { EcommerceStore } from '../../ecommerce-store';
import { ViewPanel } from '../../directives/view-panel';
import { PageHeader } from '../../components/page-header/page-header';
import { EmptyState } from '../../components/empty-state/empty-state';
import { SummarizeOrder } from '../../components/summarize-order/summarize-order';
import { CartItemRow } from './cart-item/cart-item';
import { TeaseWishlist } from './tease-wishlist/tease-wishlist';

@Component({
  selector: 'app-view-cart',
  imports: [PageHeader, EmptyState, ViewPanel, CartItemRow, TeaseWishlist, SummarizeOrder, MatButton, MatIcon, RouterLink],
  template: `
    <div class="mx-auto max-w-[1200px] px-4 py-6">
      <app-page-header title="Cart" [subtitle]="subtitle()" />

      @if (store.wishlistCount() > 0) {
        <app-tease-wishlist class="mb-6 block" />
      }

      @if (store.cartItems().length) {
        <div class="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          <section appViewPanel class="lg:col-span-2" aria-label="Items in your cart">
            @for (item of store.cartItems(); track item.product.id) {
              <app-cart-item [item]="item" />
            }
          </section>
          <app-summarize-order [totals]="store.totals()" class="lg:sticky lg:top-20">
            <button actionButton matButton="filled" class="mt-6 w-full" (click)="store.proceedToCheckout()">
              <mat-icon>lock</mat-icon>
              Go to checkout
            </button>
          </app-summarize-order>
        </div>
      } @else {
        <app-empty-state
          icon="shopping_cart"
          title="Your cart is empty"
          message="Add something from the shop and it will wait for you here."
        >
          <a matButton="filled" routerLink="/products/all">Browse all gear</a>
        </app-empty-state>
      }
    </div>
  `,
})
export default class ViewCart {
  store = inject(EcommerceStore);
  subtitle = computed(() => {
    const count = this.store.cartCount();
    return count ? `${count} ${count === 1 ? 'item' : 'items'}` : undefined;
  });

  constructor() {
    effect(() => {
      const count = this.store.cartCount();
      this.store.setPageSeoTags(
        'Cart',
        count ? `Review the ${count} items in your cart.` : 'Your cart is empty.',
      );
    });
  }
}
