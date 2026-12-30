import { Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BreakpointObserver } from '@angular/cdk/layout';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';
import { map } from 'rxjs';

import { EcommerceStore } from '../../ecommerce-store';
import { productsForSection, SHOP_SECTIONS } from '../../models/products';
import { CATEGORY_LINKS, COLLECTION_LINKS, NavLink } from '../../layout/navigation';
import { ProductCard } from '../../components/product-card/product-card';
import { WishlistButton } from '../../components/wishlist-button/wishlist-button';

@Component({
  selector: 'app-products-grid',
  imports: [
    ProductCard,
    WishlistButton,
    MatSidenavContainer,
    MatSidenavContent,
    MatSidenav,
    MatButton,
    MatIcon,
    RouterLink,
  ],
  template: `
    <mat-sidenav-container class="min-h-[calc(100dvh-64px)]">
      <mat-sidenav
        [mode]="isMobile() ? 'over' : 'side'"
        [opened]="!isMobile() || drawerOpen()"
        (openedChange)="drawerOpen.set($event)"
        class="!w-64 px-3 py-6"
      >
        @for (group of navGroups(); track group.title) {
          <h2 class="mb-2 mt-5 px-3 font-sans text-xs font-semibold text-muted first:mt-0">{{ group.title }}</h2>
          <ul class="flex flex-col gap-0.5">
            @for (item of group.links; track item.slug) {
              <li>
                <a
                  [routerLink]="item.link"
                  [attr.aria-current]="item.slug === category() ? 'page' : null"
                  (click)="onCategorySelect()"
                  class="state-layer flex h-10 items-center gap-3 rounded px-3 text-[0.9375rem]"
                  [class]="
                    item.slug === category()
                      ? 'bg-primary-soft font-semibold text-primary'
                      : 'text-muted hover:text-ink'
                  "
                >
                  <mat-icon class="small" aria-hidden="true">{{
                    item.icon
                  }}</mat-icon>
                  <span class="flex-1">{{ item.label }}</span>
                  <span class="text-xs tabular-nums text-muted">{{ item.count }}</span>
                </a>
              </li>
            }
          </ul>
        }
      </mat-sidenav>

      <mat-sidenav-content class="px-4 py-6 sm:px-8">
        <div class="mb-4 max-w-[1200px]">
          @if (isMobile()) {
            <button matButton="outlined" class="mb-4" (click)="drawerOpen.set(true)">
              <mat-icon>tune</mat-icon>
              Categories
            </button>
          }
          <h1 class="text-4xl font-bold sm:text-5xl">{{ title() }}</h1>
          <div class="mt-2 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <p class="max-w-xl text-muted">{{ intro() }}</p>
            <p class="ml-auto whitespace-nowrap">{{ products().length }} products</p>
          </div>
        </div>

        <div class="responsive-grid max-w-[1200px]">
          @for (product of products(); track category() + '-' + product.id) {
            <app-product-card [product]="product" [priority]="priorityIds().has(product.id)">
              <app-wishlist-button cardAction [product]="product" />
            </app-product-card>
          }
        </div>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
})
export default class ProductsGrid {
  category = input<string>('all');
  store = inject(EcommerceStore);
  /** Derived from the route input (not the store) so the cards and the heading always change together. */
  products = computed(() => productsForSection(this.store.products(), this.category()));
  /** First row loads eagerly. Based on the data, not $index, which changes while @for moves new rows. */
  priorityIds = computed(() => new Set(this.products().slice(0, 3).map((p) => p.id)));

  navGroups = computed(() => {
    const withCount = (links: NavLink[]) =>
      links.map((link) => {
        const slug = link.link.split('/').pop()!;
        return { ...link, slug, count: productsForSection(this.store.products(), slug).length };
      });
    return [
      { title: 'Shop', links: withCount(COLLECTION_LINKS) },
      { title: 'Categories', links: withCount(CATEGORY_LINKS) },
    ];
  });
  private section = computed(
    () => SHOP_SECTIONS.find((s) => s.slug === this.category()) ?? SHOP_SECTIONS[0],
  );
  drawerOpen = signal(false);

  readonly isMobile = toSignal(
    inject(BreakpointObserver)
      .observe('(max-width: 1023px)')
      .pipe(map((state) => state.matches)),
    { initialValue: false },
  );

  title = computed(() => this.section().label);
  intro = computed(() => this.section().intro);

  constructor() {
    effect(() => {
      const category = this.category();
      untracked(() => {
        this.store.setCategory(category);
        this.store.setPageSeoTags(this.section().label, this.section().intro);
      });
    });
  }

  onCategorySelect() {
    if (this.isMobile()) this.drawerOpen.set(false);
  }
}
