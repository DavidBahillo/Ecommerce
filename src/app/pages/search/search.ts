import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EcommerceStore } from '../../ecommerce-store';
import { SHOP_SECTIONS, searchProducts } from '../../models/products';
import { ProductCard } from '../../components/product-card/product-card';
import { WishlistButton } from '../../components/wishlist-button/wishlist-button';
import { EmptyState } from '../../components/empty-state/empty-state';
import { SearchBox } from '../../layout/search-box/search-box';

@Component({
  selector: 'app-search',
  imports: [RouterLink, ProductCard, WishlistButton, EmptyState, SearchBox],
  template: `
    <div class="mx-auto max-w-[1200px] px-4 py-8">
      <h1 class="text-3xl font-bold sm:text-4xl">
        @if (query()) {
          Results for “{{ query() }}”
        } @else {
          Search
        }
      </h1>
      <app-search-box class="mt-4 block max-w-xl" inputId="page-search" [initial]="query()" />

      @if (query()) {
        <p class="mt-4 text-muted" role="status">
          {{ results().length }} {{ results().length === 1 ? 'product' : 'products' }} found.
        </p>
      }

      @if (results().length) {
        <div class="responsive-grid mt-6">
          @for (product of results(); track query() + '-' + product.id) {
            <app-product-card [product]="product" [priority]="priorityIds().has(product.id)">
              <app-wishlist-button cardAction [product]="product" />
            </app-product-card>
          }
        </div>
      } @else {
        <app-empty-state
          icon="search"
          [title]="query() ? 'No matches' : 'What are you looking for?'"
          [message]="
            query()
              ? 'Try a shorter search, check the spelling, or browse a section below.'
              : 'Search by product name, type or category, for example keyboard, hoodie or dice.'
          "
        >
          <ul class="flex flex-wrap justify-center gap-2">
            @for (section of sections; track section.slug) {
              <li>
                <a
                  [routerLink]="['/products', section.slug]"
                  class="inline-block rounded border border-line bg-surface px-3 py-1.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                  >{{ section.label }}</a
                >
              </li>
            }
          </ul>
        </app-empty-state>
      }
    </div>
  `,
})
export default class Search {
  /** Bound from the `q` query parameter. */
  q = input<string>();
  store = inject(EcommerceStore);
  readonly sections = SHOP_SECTIONS;

  query = computed(() => (this.q() ?? '').trim());
  results = computed(() => searchProducts(this.store.products(), this.query()));
  priorityIds = computed(() => new Set(this.results().slice(0, 3).map((p) => p.id)));

  constructor() {
    effect(() => {
      const q = this.query();
      this.store.setPageSeoTags(q ? `Search: ${q}` : 'Search', 'Search the Side Quest Supply catalog.');
    });
  }
}
