import { Component, inject, input } from '@angular/core';
import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { CartItem } from '../../../models/cart';
import { QtySelector } from '../../../components/qty-selector/qty-selector';
import { EcommerceStore } from '../../../ecommerce-store';

@Component({
  selector: 'app-cart-item',
  imports: [QtySelector, MatIcon, MatIconButton, RouterLink, CurrencyPipe, NgOptimizedImage],
  template: `
    <div class="flex gap-4 border-b border-bezel py-5 first:pt-0 last:border-b-0 last:pb-0">
      <a [routerLink]="['/product', item().product.id]" class="shrink-0" tabindex="-1" aria-hidden="true">
        <img
          [ngSrc]="item().product.imageUrl"
          width="96"
          height="96"
          alt=""
          class="cartridge h-20 w-20 object-cover [--notch:12px] sm:h-24 sm:w-24"
          [style.viewTransitionName]="'product-image-' + item().product.id"
        />
      </a>
      <div class="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div class="min-w-0">
          <a [routerLink]="['/product', item().product.id]" class="font-semibold hover:underline">
            {{ item().product.name }}
          </a>
          <p class="text-sm text-muted">{{ item().product.price | currency }} each</p>
        </div>
        <div class="flex items-center justify-between gap-4 sm:justify-end">
          <app-qty-selector
            [quantity]="item().quantity"
            [label]="'Quantity of ' + item().product.name"
            (qtyUpdate)="store.setItemQuantity({ productId: item().product.id, quantity: $event })"
          />
          <span class="w-24 text-right font-display text-lg font-bold tabular-nums">
            {{ item().product.price * item().quantity | currency }}
          </span>
          <div class="flex">
            <button
              matIconButton
              [attr.aria-label]="'Move ' + item().product.name + ' to wishlist'"
              (click)="store.moveToWishlist(item().product)"
            >
              <mat-icon>favorite_border</mat-icon>
            </button>
            <button
              matIconButton
              class="danger"
              [attr.aria-label]="'Remove ' + item().product.name + ' from cart'"
              (click)="store.removeFromCart(item().product)"
            >
              <mat-icon>delete_outline</mat-icon>
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class CartItemRow {
  item = input.required<CartItem>();
  store = inject(EcommerceStore);
}
