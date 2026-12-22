import { Component, computed, inject } from '@angular/core';
import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatDialog } from '@angular/material/dialog';
import { HeaderActions } from '../header-actions/header-actions';
import { SearchBox } from '../search-box/search-box';
import { FREE_SHIPPING_THRESHOLD, RETURN_DAYS } from '../../models/policies';
import { EcommerceStore } from '../../ecommerce-store';
import { productsForSection } from '../../models/products';
import { CATEGORY_IMAGE_PRODUCT, CATEGORY_LINKS } from '../navigation';

@Component({
  selector: 'app-header',
  imports: [
    HeaderActions,
    SearchBox,
    RouterLink,
    RouterLinkActive,
    MatIconButton,
    MatIcon,
    MatMenu,
    MatMenuItem,
    MatMenuTrigger,
    CurrencyPipe,
    NgOptimizedImage,
  ],
  template: `
    <p class="bg-primary px-4 py-1.5 text-center text-xs font-semibold text-white sm:text-sm">
      Free shipping on orders over {{ freeShipping | currency: 'USD' : 'symbol' : '1.0-0' }}
      <span class="hidden sm:inline">
        and
        <a routerLink="/help" fragment="returns" class="underline">{{ returnDays }}-day returns</a>
        on everything</span
      >
    </p>
    <header class="sticky top-0 z-20 border-b border-line bg-surface/95 backdrop-blur">
      <div class="mx-auto flex h-16 max-w-[1200px] items-center gap-2 px-2 sm:px-4 lg:gap-6">
        <button matIconButton class="lg:!hidden" aria-label="Open menu" (click)="openMobileNav()">
          <mat-icon>menu</mat-icon>
        </button>

        <a routerLink="/" class="flex shrink-0 items-center rounded" aria-label="Side Quest Supply home">
          <img src="logo.svg" alt="" class="hidden h-10 w-auto sm:block" width="257" height="64" />
          <img src="logo-mark.svg" alt="" class="h-9 w-9 sm:hidden" width="64" height="64" />
        </a>

        <nav class="hidden h-full shrink-0 items-stretch lg:flex" aria-label="Main">
          <button
            type="button"
            class="nav-link"
            [class.active]="shopActive()"
            [matMenuTriggerFor]="shopMenu"
            #shopTrigger="matMenuTrigger"
          >
            Shop
            <mat-icon class="small transition-transform" [class.rotate-180]="shopTrigger.menuOpen" aria-hidden="true"
              >expand_more</mat-icon
            >
          </button>
          <a routerLink="/products/new" routerLinkActive="active" class="nav-link">New arrivals</a>
          <a routerLink="/products/sale" routerLinkActive="active" class="nav-link">On sale</a>
          <a routerLink="/help" routerLinkActive="active" class="nav-link">Help</a>
        </nav>

        <mat-menu #shopMenu="matMenu" class="shop-menu">
          <div class="w-[480px] p-2">
            <p class="px-3 pb-2 pt-1 text-xs font-semibold text-muted">Shop by category</p>
            <div class="grid grid-cols-2 gap-1">
              @for (tile of categoryTiles(); track tile.link) {
                <a mat-menu-item [routerLink]="tile.link" class="category-tile">
                  <span class="flex items-center gap-3 py-2">
                    <img
                      [ngSrc]="tile.image"
                      width="56"
                      height="56"
                      alt=""
                      class="cartridge h-14 w-14 shrink-0 object-cover [--notch:10px]"
                    />
                    <span class="flex flex-col">
                      <span class="font-semibold text-ink">{{ tile.label }}</span>
                      <span class="text-sm text-muted">{{ tile.count }} products</span>
                    </span>
                  </span>
                </a>
              }
            </div>
            <div class="mt-2 border-t border-line pt-2">
              <a mat-menu-item routerLink="/products/all">
                <mat-icon class="!text-primary">grid_view</mat-icon>
                <span class="font-semibold">Shop all gear</span>
              </a>
            </div>
          </div>
        </mat-menu>

        <app-search-box class="ms-auto hidden w-full min-w-0 max-w-xs md:block xl:max-w-sm" />
        <a matIconButton routerLink="/search" class="ms-auto md:!hidden" aria-label="Search">
          <mat-icon>search</mat-icon>
        </a>
        <app-header-actions class="shrink-0" />
      </div>
    </header>
  `,
  styles: `
    :host {
      display: contents;
    }
    .nav-link {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 0.125rem;
      padding: 0 0.875rem;
      font-size: 0.9375rem;
      font-weight: 600;
      white-space: nowrap;
      color: var(--color-muted);
      transition: color 150ms;
    }
    .nav-link:hover,
    .nav-link[aria-expanded='true'],
    .nav-link.active {
      color: var(--color-ink);
    }
    .nav-link::after {
      content: '';
      position: absolute;
      inset-inline: 0.875rem;
      bottom: -1px;
      height: 2px;
      background: transparent;
    }
    .nav-link.active::after {
      background: var(--color-primary);
    }
    .category-tile {
      height: auto;
      min-height: 0;
    }
  `,
})
export class Header {
  private store = inject(EcommerceStore);
  private dialog = inject(MatDialog);
  private router = inject(Router);

  readonly freeShipping = FREE_SHIPPING_THRESHOLD;
  readonly returnDays = RETURN_DAYS;

  private url = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  /** "Shop" is highlighted on all gear and category pages (collections have their own links). */
  shopActive = computed(() => /^\/products\/(all|hardware|peripherals|apparel|collectibles)\b/.test(this.url()));

  categoryTiles = computed(() =>
    CATEGORY_LINKS.map((link) => {
      const slug = link.link.split('/').pop()!;
      const products = productsForSection(this.store.products(), slug);
      return {
        ...link,
        count: products.length,
        image: products.find((p) => p.id === CATEGORY_IMAGE_PRODUCT[slug])?.imageUrl ?? products[0].imageUrl,
      };
    }),
  );

  async openMobileNav() {
    const { MobileNav } = await import('../mobile-nav/mobile-nav');
    this.dialog.open(MobileNav, {
      position: { left: '0', top: '0' },
      height: '100dvh',
      width: 'min(86vw, 340px)',
      maxWidth: '100vw',
      panelClass: 'nav-drawer',
      ariaLabel: 'Site menu',
    });
  }
}
