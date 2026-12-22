import { Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { CurrencyPipe, TitleCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { QtySelector } from '../../components/qty-selector/qty-selector';
import { StarRating } from '../../components/star-rating/star-rating';
import { StockStatus } from '../../components/stock-status/stock-status';
import { EcommerceStore } from '../../ecommerce-store';
import { FREE_SHIPPING_THRESHOLD, RETURN_DAYS, WARRANTY_YEARS } from '../../models/policies';
import { Price } from '../../components/price/price';
import { ProductBadges } from '../../components/product-badges/product-badges';
import { Product, summarizeReviews } from '../../models/products';

@Component({
  selector: 'app-product-info',
  imports: [MatButton, MatIcon, CurrencyPipe, TitleCasePipe, RouterLink, QtySelector, StockStatus, StarRating, Price, ProductBadges],
  template: `
    <div class="flex flex-col">
      <div class="flex items-center gap-3">
        <a [routerLink]="['/products', product().category]" class="text-sm font-semibold text-link hover:underline">
          {{ product().category | titlecase }}
        </a>
        <app-product-badges [product]="product()" />
      </div>
      <h1 class="mt-2 text-3xl font-bold sm:text-4xl">{{ product().name }}</h1>

      <a [routerLink]="[]" fragment="reviews" class="mt-3 self-start rounded hover:underline">
        <app-star-rating [rating]="summary().average">
          {{ summary().average.toFixed(1) }} from {{ summary().count }} {{ summary().count === 1 ? 'review' : 'reviews' }}
        </app-star-rating>
      </a>

      <p class="mt-5 max-w-prose leading-relaxed text-muted">{{ product().description }}</p>

      <div class="mt-6 flex flex-wrap items-center gap-4">
        <app-price [product]="product()" size="lg" />
        <app-stock-status [inStock]="product().inStock" />
      </div>

      <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <app-qty-selector [quantity]="quantity()" (qtyUpdate)="quantity.set($event)" />
        <button matButton="filled" [disabled]="!product().inStock" (click)="store.addToCart(product(), quantity())">
          <mat-icon>add_shopping_cart</mat-icon>
          Add to cart
        </button>
        <button matButton="outlined" [attr.aria-pressed]="isInWishlist()" (click)="store.toggleWishlist(product())">
          <mat-icon [class.text-primary]="isInWishlist()">{{ isInWishlist() ? 'favorite' : 'favorite_border' }}</mat-icon>
          {{ isInWishlist() ? 'In your wishlist' : 'Add to wishlist' }}
        </button>
      </div>

      <ul class="mt-8 flex flex-col gap-3 border-t border-line pt-6 text-sm text-muted">
        <li class="flex items-center gap-3">
          <mat-icon class="small text-muted">local_shipping</mat-icon>
          Free shipping on orders over {{ freeShippingThreshold | currency: 'USD' : 'symbol' : '1.0-0' }}
        </li>
        <li class="flex items-center gap-3">
          <mat-icon class="small text-muted">autorenew</mat-icon>
          {{ returnDays }}-day returns
        </li>
        @if (hasWarranty()) {
          <li class="flex items-center gap-3">
            <mat-icon class="small text-muted">verified_user</mat-icon>
            {{ warrantyYears }}-year warranty
          </li>
        }
      </ul>
    </div>
  `,
})
export class ProductInfo {
  product = input.required<Product>();
  store = inject(EcommerceStore);
  quantity = signal(1);
  readonly freeShippingThreshold = FREE_SHIPPING_THRESHOLD;
  readonly returnDays = RETURN_DAYS;
  readonly warrantyYears = WARRANTY_YEARS;

  hasWarranty = computed(() => ['hardware', 'peripherals'].includes(this.product().category));
  private productId = computed(() => this.product().id);
  summary = computed(() => summarizeReviews(this.product().reviews));
  isInWishlist = computed(() => this.store.wishlistIds().includes(this.product().id));

  constructor() {
    // Reset the quantity when navigating to another product.
    effect(() => {
      this.productId();
      untracked(() => this.quantity.set(1));
    });
  }
}
