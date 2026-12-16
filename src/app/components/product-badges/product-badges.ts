import { Component, computed, input } from '@angular/core';
import { Product, discountPercent, isOnSale } from '../../models/products';

/** "New" and discount labels, shown on cards and the product page. */
@Component({
  selector: 'app-product-badges',
  template: `
    @if (product().isNew || onSale()) {
      <span class="flex flex-wrap gap-1.5">
        @if (product().isNew) {
          <span class="rounded-sm bg-cyan px-2 py-0.5 text-xs font-bold text-night">New</span>
        }
        @if (onSale()) {
          <span class="rounded-sm bg-magenta px-2 py-0.5 text-xs font-bold text-night">-{{ discount() }}%</span>
        }
      </span>
    }
  `,
})
export class ProductBadges {
  product = input.required<Product>();
  onSale = computed(() => isOnSale(this.product()));
  discount = computed(() => discountPercent(this.product()));
}
