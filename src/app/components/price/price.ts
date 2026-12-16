import { Component, computed, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Product, discountPercent, isOnSale } from '../../models/products';

/** Product price, with the original price struck through when it is on sale. */
@Component({
  selector: 'app-price',
  imports: [CurrencyPipe],
  template: `
    <span class="flex flex-wrap items-baseline gap-x-2">
      <span class="font-display font-bold" [class]="sizeClass()" [class.text-magenta]="onSale()">
        {{ product().price | currency }}
      </span>
      @if (onSale()) {
        <s class="text-sm text-muted">
          <span class="sr-only">was </span>{{ product().compareAtPrice | currency }}
        </s>
        @if (size() === 'lg') {
          <span class="text-sm font-semibold text-magenta">Save {{ discount() }}%</span>
        }
      }
    </span>
  `,
})
export class Price {
  product = input.required<Product>();
  size = input<'md' | 'lg'>('md');
  onSale = computed(() => isOnSale(this.product()));
  discount = computed(() => discountPercent(this.product()));
  sizeClass = computed(() => (this.size() === 'lg' ? 'text-4xl' : 'text-2xl'));
}
