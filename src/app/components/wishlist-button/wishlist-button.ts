import { Component, computed, inject, input } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { EcommerceStore } from '../../ecommerce-store';
import { Product } from '../../models/products';

@Component({
  selector: 'app-wishlist-button',
  imports: [MatIcon, MatIconButton],
  template: `
    <button
      matIconButton
      class="!bg-surface/80 backdrop-blur"
      [class.!text-primary]="isInWishlist()"
      [attr.aria-pressed]="isInWishlist()"
      [attr.aria-label]="(isInWishlist() ? 'Remove from wishlist: ' : 'Add to wishlist: ') + product().name"
      (click)="store.toggleWishlist(product())"
    >
      <mat-icon>{{ isInWishlist() ? 'favorite' : 'favorite_border' }}</mat-icon>
    </button>
  `,
})
export class WishlistButton {
  product = input.required<Product>();
  store = inject(EcommerceStore);
  isInWishlist = computed(() => this.store.wishlistIds().includes(this.product().id));
}
