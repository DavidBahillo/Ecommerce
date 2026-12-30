import { Component, OnInit, computed, inject, input } from '@angular/core';
import { NgOptimizedImage, TitleCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { EcommerceStore } from '../../ecommerce-store';
import { Product, summarizeReviews } from '../../models/products';
import { StarRating } from '../star-rating/star-rating';
import { Price } from '../price/price';
import { ProductBadges } from '../product-badges/product-badges';

@Component({
  selector: 'app-product-card',
  imports: [MatIcon, MatButton, RouterLink, StarRating, Price, ProductBadges, TitleCasePipe, NgOptimizedImage],
  template: `
    <!-- Outer layer draws the border, including the diagonal of the notched corner. -->
    <article class="cartridge h-full bg-line p-px transition-colors hover:bg-primary focus-within:bg-primary">
      <div class="cartridge relative flex h-full flex-col bg-surface">
        <div class="relative aspect-square overflow-hidden bg-page">
          <img
            [ngSrc]="product().imageUrl"
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
            [priority]="eager"
            [alt]="product().name"
            class="object-cover"
            [style.viewTransitionName]="'product-image-' + product().id"
          />
          <div class="absolute right-5 top-5 z-10">
            <ng-content select="[cardAction]" />
          </div>
          <app-product-badges class="absolute left-3 top-3" [product]="product()" />
        </div>

        <div class="flex flex-1 flex-col gap-2 p-4">
          <span class="text-xs font-semibold text-secondary">{{ product().category | titlecase }}</span>
          <h3 class="text-lg font-bold">
            <a
              [routerLink]="['/product', product().id]"
              class="outline-none after:absolute after:inset-0 after:content-['']"
              >{{ product().name }}</a
            >
          </h3>
          <app-star-rating tone="muted" [rating]="summary().average">
            {{ summary().average.toFixed(1) }} ({{ summary().count }})
          </app-star-rating>

          <div class="mt-auto flex items-center justify-between gap-3 pt-3">
            <app-price [product]="product()" />
            <button
              matButton="filled"
              class="relative z-10"
              [disabled]="!product().inStock"
              [attr.aria-label]="product().inStock ? 'Add ' + product().name + ' to cart' : product().name + ': out of stock'"
              (click)="store.addToCart(product())"
            >
              @if (product().inStock) {
                <mat-icon>add_shopping_cart</mat-icon>
              }
              {{ product().inStock ? 'Add' : 'Out of stock' }}
            </button>
          </div>
        </div>
      </div>
    </article>
  `,
  styles: `
    :host {
      display: block;
      height: 100%;
    }
  `,
})
export class ProductCard implements OnInit {
  product = input.required<Product>();
  priority = input(false);
  /**
   * NgOptimizedImage reads `priority` once and throws if it changes, but list views may be
   * reused with a new position. Capture the first value and keep it.
   */
  protected eager = false;

  ngOnInit() {
    this.eager = this.priority();
  }
  store = inject(EcommerceStore);
  summary = computed(() => summarizeReviews(this.product().reviews));
}
