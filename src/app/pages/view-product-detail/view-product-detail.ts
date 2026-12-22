import { Component, computed, effect, inject, input, untracked } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { BackButton } from '../../components/back-button/back-button';
import { EmptyState } from '../../components/empty-state/empty-state';
import { EcommerceStore } from '../../ecommerce-store';
import { ProductInfo } from './product-info';
import { ViewReviews } from './view-reviews/view-reviews';

@Component({
  selector: 'app-view-product-detail',
  imports: [BackButton, EmptyState, MatButton, RouterLink, ProductInfo, ViewReviews, NgOptimizedImage],
  template: `
    <div class="mx-auto max-w-[1200px] px-4 py-6">
      <app-back-button [navigateTo]="backRoute()">Continue shopping</app-back-button>

      @if (store.selectedProduct(); as product) {
        <div class="mt-4 mb-10 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <div class="cartridge self-start bg-line p-px [--notch:36px]">
            <div class="cartridge relative aspect-square bg-surface [--notch:36px]">
              <img
                [ngSrc]="product.imageUrl"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                [alt]="product.name"
                class="object-cover"
                [style.viewTransitionName]="'product-image-' + product.id"
              />
            </div>
          </div>
          <app-product-info [product]="product" />
        </div>
        <app-view-reviews [product]="product" />
      } @else {
        <app-empty-state
          icon="search_off"
          title="Product not found"
          [pageTitle]="true"
          message="This product is not in the catalog. It may have been removed, or the link is incomplete."
        >
          <a matButton="filled" routerLink="/products/all">Browse all gear</a>
        </app-empty-state>
      }
    </div>
  `,
})
export default class ViewProductDetail {
  productId = input.required<string>();
  store = inject(EcommerceStore);
  backRoute = computed(() => `/products/${this.store.category()}`);

  constructor() {
    effect(() => {
      const productId = this.productId();
      // Only the route param should re-run this effect, not store updates made by these calls.
      untracked(() => {
        this.store.setProductId(productId);
        this.store.setSelectedProductSeoTags(productId);
      });
    });
  }
}
