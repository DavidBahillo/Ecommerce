import { Component, computed, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { EcommerceStore } from '../../ecommerce-store';
import { summarizeReviews } from '../../models/products';
import { RETURN_DAYS, WARRANTY_YEARS } from '../../models/policies';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1400&h=700&fit=crop&auto=format&q=75';

@Component({
  selector: 'app-about',
  imports: [NgOptimizedImage, RouterLink, MatButton, MatIcon],
  template: `
    <article>
      <header class="mx-auto max-w-[1200px] px-4 pt-10">
        <h1 class="max-w-3xl text-4xl font-bold sm:text-6xl">We sell the gear we play with.</h1>
        <p class="mt-5 max-w-2xl text-lg text-muted">
          Side Quest Supply is a small team of players in Portland, Oregon. We test what we stock, write honest product
          pages and answer every email ourselves.
        </p>
        <div class="cartridge relative mt-10 aspect-[2/1] [--notch:48px]">
          <img [ngSrc]="heroImage" fill priority sizes="100vw" alt="Rows of arcade cabinets lit up in a dark game room" class="object-cover" />
        </div>
      </header>

      <div class="mx-auto grid max-w-[1200px] gap-12 px-4 py-16 lg:grid-cols-[1fr_1fr]">
        <section>
          <h2 class="text-3xl font-bold">How it started</h2>
          <div class="mt-4 flex max-w-prose flex-col gap-4 text-muted">
            <p>
              In 2021 we set up a folding table of dice, pins and prints at our local game nights. People kept asking where
              to find the controller we used, the chair we sat in, the mat under the minis. So we started stocking those
              too.
            </p>
            <p>
              Today the shop carries hardware, peripherals, apparel and collectibles, but the rule from that first table
              still applies: if we would not use it ourselves, it does not go on the shelf.
            </p>
          </div>
        </section>

        <section>
          <h2 class="text-3xl font-bold">What we promise</h2>
          <ul class="mt-4 flex flex-col gap-5">
            @for (promise of promises; track promise.title) {
              <li class="flex gap-4">
                <mat-icon class="shrink-0 text-primary" aria-hidden="true">{{ promise.icon }}</mat-icon>
                <div>
                  <p class="font-semibold">{{ promise.title }}</p>
                  <p class="text-muted">{{ promise.text }}</p>
                </div>
              </li>
            }
          </ul>
        </section>
      </div>

      <section class="mx-auto max-w-[1200px] px-4">
        <div class="flex flex-col items-start gap-5 rounded border border-line bg-surface p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 class="text-2xl font-bold">Rated {{ rating().average.toFixed(1) }} out of 5 by our customers</h2>
            <p class="mt-1 text-muted">Based on {{ rating().count }} reviews across the shop.</p>
          </div>
          <a matButton="filled" routerLink="/products/all">Browse all gear</a>
        </div>
      </section>
    </article>
  `,
})
export default class About {
  store = inject(EcommerceStore);
  readonly heroImage = HERO_IMAGE;
  rating = computed(() => summarizeReviews(this.store.products().flatMap((p) => p.reviews)));

  readonly promises = [
    { icon: 'sports_esports', title: 'Tested before it is listed', text: 'Every product spends time on our own desks first.' },
    { icon: 'reviews', title: 'Honest reviews', text: 'We publish every customer review, good or bad.' },
    { icon: 'autorenew', title: `${RETURN_DAYS}-day returns`, text: 'Unused items come back for a full refund.' },
    { icon: 'verified_user', title: `${WARRANTY_YEARS}-year warranty`, text: 'On all hardware and peripherals.' },
  ];

  constructor() {
    this.store.setPageSeoTags('About us', 'A small team of players in Portland selling the gear we use ourselves.');
  }
}
