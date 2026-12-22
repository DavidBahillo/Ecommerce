import { Component, computed, inject } from '@angular/core';
import { CurrencyPipe, DatePipe, NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

import { EcommerceStore } from '../../ecommerce-store';
import { CATEGORIES, isOnSale, productsForSection, SHOP_SECTIONS, summarizeReviews } from '../../models/products';
import { FREE_SHIPPING_THRESHOLD, RETURN_DAYS, WARRANTY_YEARS, DELIVERY_DAYS } from '../../models/policies';
import { ProductCard } from '../../components/product-card/product-card';
import { WishlistButton } from '../../components/wishlist-button/wishlist-button';
import { SectionHeading } from '../../components/section-heading/section-heading';
import { StarRating } from '../../components/star-rating/star-rating';
import { Avatar } from '../../components/avatar/avatar';
import { Price } from '../../components/price/price';
import { CATEGORY_IMAGE_PRODUCT } from '../../layout/navigation';

const FEATURED_PRODUCT_ID = 6;
const ABOUT_IMAGE = 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=900&h=900&fit=crop&auto=format&q=75';

@Component({
  selector: 'app-home',
  imports: [
    RouterLink,
    NgOptimizedImage,
    DatePipe,
    MatButton,
    MatIcon,
    ProductCard,
    WishlistButton,
    SectionHeading,
    StarRating,
    Avatar,
    Price,
  ],
  template: `
    <!-- Hero ---------------------------------------------------------------->
    <section class="mx-auto grid max-w-[1200px] items-center gap-10 px-4 pt-10 pb-16 lg:grid-cols-[1.05fr_1fr] lg:pt-16">
      <div>
        <h1 class="hero-title font-display font-bold">Gear for every side quest.</h1>
        <p class="mt-5 max-w-lg text-lg text-muted">
          Controllers, cabinets, apparel and tabletop treasures, picked by players and shipped from Portland.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a matButton="filled" routerLink="/products/all" class="!h-12 !px-6">Shop all gear</a>
          <a matButton="outlined" routerLink="/products/sale" class="!h-12 !px-6">See what's on sale</a>
        </div>
        <a routerLink="/products/all" class="mt-8 inline-flex items-center gap-3 rounded text-sm text-muted transition-colors hover:text-ink">
          <app-star-rating [rating]="storeRating().average" />
          <span>
            <span class="font-semibold text-ink">{{ storeRating().average.toFixed(1) }} out of 5</span>
            from {{ storeRating().count }} customer reviews
          </span>
        </a>
      </div>

      @if (featured(); as product) {
        <div class="relative pb-10 lg:pb-0">
          <a [routerLink]="['/product', product.id]" class="group block" [attr.aria-label]="'View ' + product.name">
            <div class="cartridge bg-line p-px transition-colors group-hover:bg-primary group-focus-visible:bg-primary [--notch:56px]">
              <div class="cartridge relative aspect-[4/3.4] bg-surface [--notch:56px]">
                <img
                  [ngSrc]="product.imageUrl"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  alt=""
                  class="object-cover"
                  [style.viewTransitionName]="'product-image-' + product.id"
                />
              </div>
            </div>
          </a>
          <div
            class="absolute bottom-0 left-4 right-4 flex items-center justify-between gap-4 rounded border border-line bg-surface/95 p-4 shadow-sm backdrop-blur sm:left-auto sm:right-6 sm:w-80 lg:-bottom-6"
          >
            <div class="min-w-0">
              <p class="text-xs font-semibold text-secondary">Just landed</p>
              <a [routerLink]="['/product', product.id]" class="block truncate font-semibold hover:underline">
                {{ product.name }}
              </a>
              <app-price [product]="product" />
            </div>
            <a matButton="filled" [routerLink]="['/product', product.id]" class="shrink-0">View</a>
          </div>
        </div>
      }
    </section>

    <!-- Perks --------------------------------------------------------------->
    <section class="border-y border-line bg-surface" aria-label="Store perks">
      <ul class="mx-auto grid max-w-[1200px] grid-cols-2 gap-6 px-4 py-6 lg:grid-cols-4">
        @for (perk of perks; track perk.title) {
          <li class="flex items-start gap-3">
            <mat-icon class="shrink-0 text-primary" aria-hidden="true">{{ perk.icon }}</mat-icon>
            <div>
              <p class="font-semibold">{{ perk.title }}</p>
              <p class="text-sm text-muted">{{ perk.text }}</p>
            </div>
          </li>
        }
      </ul>
    </section>

    <div class="mx-auto flex max-w-[1200px] flex-col gap-20 px-4 py-16">
      <!-- Categories -------------------------------------------------------->
      <section>
        <app-section-heading title="Shop by category" />
        <ul class="grid grid-cols-2 gap-4 lg:grid-cols-4">
          @for (tile of categoryTiles(); track tile.slug) {
            <li>
              <a [routerLink]="['/products', tile.slug]" class="group block">
                <div class="cartridge bg-line p-px transition-colors group-hover:bg-primary group-focus-visible:bg-primary">
                  <div class="cartridge relative aspect-square bg-surface">
                    <img [ngSrc]="tile.image" fill sizes="(max-width: 1024px) 50vw, 25vw" alt="" class="object-cover opacity-80 transition-opacity group-hover:opacity-100" />
                    <div class="absolute inset-x-0 bottom-0 bg-linear-to-t from-surface via-surface/80 to-transparent p-4 pt-12">
                      <p class="font-display text-xl font-bold">{{ tile.label }}</p>
                      <p class="text-sm text-muted">{{ tile.count }} products</p>
                    </div>
                  </div>
                </div>
              </a>
            </li>
          }
        </ul>
      </section>

      <!-- New arrivals ------------------------------------------------------>
      <section>
        <app-section-heading
          title="New arrivals"
          subtitle="The latest drops in the shop."
          link="/products/new"
          linkLabel="All new arrivals"
        />
        <div class="responsive-grid">
          @for (product of newArrivals(); track product.id) {
            <app-product-card [product]="product">
              <app-wishlist-button cardAction [product]="product" />
            </app-product-card>
          }
        </div>
      </section>

      <!-- Sale -------------------------------------------------------------->
      <section>
        <app-section-heading
          title="On sale now"
          [subtitle]="'Up to ' + maxDiscount() + '% off while stock lasts.'"
          link="/products/sale"
          linkLabel="All deals"
        />
        <div class="responsive-grid">
          @for (product of onSale(); track product.id) {
            <app-product-card [product]="product">
              <app-wishlist-button cardAction [product]="product" />
            </app-product-card>
          }
        </div>
      </section>

      <!-- Reviews ----------------------------------------------------------->
      <section>
        <app-section-heading title="What players are saying" subtitle="Recent five-star reviews from the shop." />
        <ul class="grid gap-4 md:grid-cols-3">
          @for (item of highlightedReviews(); track item.review.id) {
            <li class="flex flex-col rounded border border-line bg-surface p-5">
              <app-star-rating [rating]="item.review.rating" />
              <p class="mt-3 font-semibold">{{ item.review.title }}</p>
              <p class="mt-2 flex-1 text-muted">{{ item.review.comment }}</p>
              <div class="mt-5 flex items-center gap-3 border-t border-line pt-4">
                <app-avatar [name]="item.review.userName" [size]="36" />
                <div class="min-w-0 flex-1 text-sm">
                  <p class="flex justify-between gap-2">
                    <span class="font-semibold">{{ item.review.userName }}</span>
                    <time class="text-muted" [attr.datetime]="item.review.reviewDate">{{ item.review.reviewDate | date: 'MMM d' }}</time>
                  </p>
                  <a
                    [routerLink]="['/product', item.productId]"
                    fragment="reviews"
                    class="block truncate text-link hover:underline"
                    >{{ item.productName }}</a
                  >
                </div>
              </div>
            </li>
          }
        </ul>
      </section>

      <!-- About teaser ------------------------------------------------------>
      <section class="grid items-center gap-8 rounded border border-line bg-surface p-6 md:grid-cols-2 md:p-10">
        <div class="cartridge relative aspect-[4/3] [--notch:32px]">
          <img [ngSrc]="aboutImage" fill sizes="(max-width: 768px) 100vw, 50vw" alt="Rows of arcade cabinets in a dark game room" class="object-cover" />
        </div>
        <div>
          <h2 class="text-3xl font-bold">Started at game night</h2>
          <p class="mt-4 text-muted">
            Side Quest Supply began as a folding table of dice and pins at our local game nights. Today we stock gear we
            use ourselves, test it before it goes on the shelf, and ship every order from our Portland warehouse.
          </p>
          <a matButton="outlined" routerLink="/about" class="mt-6">Read our story</a>
        </div>
      </section>
    </div>
  `,
  styles: `
    .hero-title {
      font-size: clamp(2.75rem, 7vw, 5.25rem);
      line-height: 0.95;
      letter-spacing: -0.03em;
    }
  `,
})
export default class Home {
  store = inject(EcommerceStore);
  readonly aboutImage = ABOUT_IMAGE;

  readonly perks = [
    {
      icon: 'local_shipping',
      title: 'Free shipping over ' + new CurrencyPipe('en-US').transform(FREE_SHIPPING_THRESHOLD, 'USD', 'symbol', '1.0-0'),
      text: `Delivered in ${DELIVERY_DAYS} business days.`,
    },
    { icon: 'autorenew', title: `${RETURN_DAYS}-day returns`, text: 'Changed your mind? Send it back.' },
    { icon: 'verified_user', title: `${WARRANTY_YEARS}-year warranty`, text: 'On every hardware and peripheral item.' },
    { icon: 'lock', title: 'Secure checkout', text: 'Payments handled by Stripe.' },
  ];

  featured = computed(() => this.store.products().find((p) => p.id === FEATURED_PRODUCT_ID));

  storeRating = computed(() => summarizeReviews(this.store.products().flatMap((p) => p.reviews)));

  categoryTiles = computed(() =>
    CATEGORIES.map((slug) => {
      const products = productsForSection(this.store.products(), slug);
      return {
        slug,
        label: SHOP_SECTIONS.find((s) => s.slug === slug)!.label,
        count: products.length,
        image: (products.find((p) => p.id === CATEGORY_IMAGE_PRODUCT[slug]) ?? products[0]).imageUrl,
      };
    }),
  );

  /** The featured product is already in the hero, so the row skips it. */
  newArrivals = computed(() =>
    productsForSection(this.store.products(), 'new')
      .filter((p) => p.id !== FEATURED_PRODUCT_ID)
      .slice(0, 4),
  );
  onSale = computed(() => productsForSection(this.store.products(), 'sale').slice(0, 4));
  maxDiscount = computed(() =>
    Math.max(
      0,
      ...this.store
        .products()
        .filter(isOnSale)
        .map((p) => Math.round((1 - p.price / p.compareAtPrice!) * 100)),
    ),
  );

  /** Three most recent 5-star reviews from different products. */
  highlightedReviews = computed(() =>
    this.store
      .products()
      .flatMap((p) => p.reviews.filter((r) => r.rating === 5).map((review) => ({ review, productId: p.id, productName: p.name })))
      .sort((a, b) => new Date(b.review.reviewDate).getTime() - new Date(a.review.reviewDate).getTime())
      .filter((item, index, all) => all.findIndex((other) => other.productId === item.productId) === index)
      .slice(0, 3),
  );

  constructor() {
    this.store.setPageSeoTags(
      'Gaming gear, apparel and collectibles',
      'Controllers, cabinets, apparel and tabletop treasures, picked by players and shipped from Portland.',
    );
  }
}
