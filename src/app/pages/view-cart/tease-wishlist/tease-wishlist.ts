import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { ViewPanel } from '../../../directives/view-panel';
import { EcommerceStore } from '../../../ecommerce-store';

@Component({
  selector: 'app-tease-wishlist',
  imports: [ViewPanel, MatButton, MatIcon, RouterLink],
  template: `
    <aside appViewPanel class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div class="flex items-center gap-3">
        <mat-icon class="text-primary" aria-hidden="true">favorite</mat-icon>
        <p>
          <span class="font-semibold">
            {{ store.wishlistCount() }} {{ store.wishlistCount() === 1 ? 'item' : 'items' }} in your wishlist.
          </span>
          <span class="text-muted"> Move them here when you are ready.</span>
        </p>
      </div>
      <div class="flex flex-wrap gap-2">
        <a matButton routerLink="/wishlist">View wishlist</a>
        <button matButton="outlined" (click)="store.addWishlistToCart()">
          <mat-icon>add_shopping_cart</mat-icon>
          Add available items
        </button>
      </div>
    </aside>
  `,
})
export class TeaseWishlist {
  store = inject(EcommerceStore);
}
