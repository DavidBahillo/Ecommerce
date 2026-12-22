import { Component, computed, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { EcommerceStore } from '../../ecommerce-store';
import { ProductCard } from '../../components/product-card/product-card';
import { PageHeader } from '../../components/page-header/page-header';
import { EmptyState } from '../../components/empty-state/empty-state';

@Component({
  selector: 'app-my-wishlist',
  imports: [ProductCard, PageHeader, EmptyState, MatIcon, MatButton, MatIconButton, RouterLink],
  template: `
    <div class="mx-auto max-w-[1200px] px-4 py-6">
      <app-page-header title="Wishlist" [subtitle]="subtitle()" />

      @if (store.wishlistCount() > 0) {
        <div class="mb-6 flex flex-wrap gap-3">
          <button matButton="filled" (click)="store.addWishlistToCart()">
            <mat-icon>add_shopping_cart</mat-icon>
            Add available items to cart
          </button>
          <button matButton="outlined" class="danger" (click)="store.clearWishlist()">Clear wishlist</button>
        </div>
        <div class="responsive-grid">
          @for (product of store.wishlistItems(); track product.id) {
            <app-product-card [product]="product">
              <button
                cardAction
                matIconButton
                class="!bg-surface/80 backdrop-blur"
                [attr.aria-label]="'Remove ' + product.name + ' from wishlist'"
                (click)="store.removeFromWishlist(product)"
              >
                <mat-icon>delete_outline</mat-icon>
              </button>
            </app-product-card>
          }
        </div>
      } @else {
        <app-empty-state
          icon="favorite_border"
          title="Your wishlist is empty"
          message="Tap the heart on any product to save it here for later."
        >
          <a matButton="filled" routerLink="/products/all">Browse all gear</a>
        </app-empty-state>
      }
    </div>
  `,
})
export default class MyWishlist {
  store = inject(EcommerceStore);
  subtitle = computed(() => {
    const count = this.store.wishlistCount();
    return count ? `${count} saved ${count === 1 ? 'item' : 'items'}` : undefined;
  });

  constructor() {
    effect(() => {
      const count = this.store.wishlistCount();
      this.store.setPageSeoTags(
        'Wishlist',
        count ? `You have ${count} saved items.` : 'Save products to your wishlist for later.',
      );
    });
  }
}
