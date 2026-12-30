import { Component, afterNextRender, computed, effect, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

import { EcommerceStore } from '../../../ecommerce-store';
import { summarizeReviews } from '../../../models/products';
import { StarRating } from '../../../components/star-rating/star-rating';
import { Price } from '../../../components/price/price';
import { HERO_SLIDES } from './hero-slides';

const SLIDE_MS = 6000;

/**
 * Home hero. The last words of the title rotate, and the matching product is swapped
 * like a game cartridge: the old one is pulled out of the console, the new one is pushed in.
 */
@Component({
  selector: 'app-hero',
  imports: [NgOptimizedImage, RouterLink, MatButton, MatIconButton, MatIcon, StarRating, Price],
  template: `
    <section class="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-4 pt-10 pb-16 lg:grid-cols-[1.05fr_1fr] lg:pt-16">
      <div>
        <h1 class="hero-title font-display font-bold">
          <!-- Screen readers and search engines get one stable sentence. -->
          <span class="sr-only">{{ fullTitle() }}</span>
          <span aria-hidden="true">
            Gear for every
            <span class="words text-primary">
              @for (slide of slides(); track slide.word; let i = $index) {
                <span class="word" [class]="stateOf(i)">{{ slide.word }}.</span>
              }
            </span>
          </span>
        </h1>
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

      @if (current(); as product) {
        <div class="min-w-0">
          <a
            [routerLink]="['/product', product.id]"
            class="group relative mx-4 block aspect-[4/3.3] outline-none sm:mx-6"
            [attr.aria-label]="'View ' + product.name"
            (mouseenter)="held.set(true)"
            (mouseleave)="held.set(false)"
            (focus)="held.set(true)"
            (blur)="held.set(false)"
          >
            @for (slide of slides(); track slide.word; let i = $index) {
              <div class="game absolute inset-x-0 top-0 -bottom-6" [class]="stateOf(i)">
                <div
                  class="cartridge absolute inset-x-0 top-0 bottom-6 bg-line p-px transition-colors group-hover:bg-primary group-focus-visible:bg-primary [--notch:56px]"
                >
                  <div class="cartridge relative h-full bg-surface [--notch:56px]">
                    <img
                      [ngSrc]="slide.product.imageUrl"
                      fill
                      [priority]="i === 0"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      alt=""
                      class="object-cover"
                      [style.viewTransitionName]="i === active() ? 'product-image-' + slide.product.id : null"
                    />
                  </div>
                </div>
                <!-- Connector: hidden inside the console until the cartridge is pulled out. -->
                <div class="pins absolute inset-x-[12%] bottom-0 h-6"></div>
              </div>
            }
          </a>

          <!-- Console -->
          <div class="relative z-10 rounded border border-line bg-surface shadow-sm">
            <div class="mx-2 h-2 rounded-b-sm bg-ink sm:mx-4" aria-hidden="true"></div>
            <div class="flex items-center gap-3 p-4">
              @for (item of [product]; track item.id) {
                <div class="info flex min-w-0 flex-1 items-center gap-4" [class.booting]="previous() !== null">
                  <div class="min-w-0 flex-1">
                    <a [routerLink]="['/product', item.id]" class="block truncate font-semibold hover:underline">
                      {{ item.name }}
                    </a>
                    <app-price [product]="item" />
                  </div>
                  <a matButton="filled" [routerLink]="['/product', item.id]" class="shrink-0">View</a>
                </div>
              }
              <button
                matIconButton
                class="shrink-0"
                [attr.aria-label]="playing() ? 'Pause product rotation' : 'Play product rotation'"
                (click)="playing.set(!playing())"
              >
                <mat-icon>{{ playing() ? 'pause' : 'play_arrow' }}</mat-icon>
              </button>
            </div>
          </div>
        </div>
      }
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .hero-title {
      font-size: clamp(2.75rem, 7vw, 5.25rem);
      line-height: 0.95;
      letter-spacing: -0.03em;
    }

    /* All words (and all cartridges) are stacked, so swapping them never moves the layout. */
    .words {
      display: grid;
    }
    .word {
      grid-area: 1 / 1;
      white-space: nowrap;
    }
    /* How far a cartridge travels. Shorter when stacked, so it stays clear of the text above. */
    .game {
      --lift: -56px;
    }
    @media (min-width: 1024px) {
      .game {
        --lift: -34%;
      }
    }
    .pins {
      background: repeating-linear-gradient(90deg, var(--color-yellow-500) 0 10px, var(--color-gray-800) 10px 16px);
      border: 4px solid var(--color-gray-800);
      border-top: 0;
    }

    .idle {
      visibility: hidden;
    }
    /* One slow, overlapping movement: the old cartridge glides out while the new one comes in. */
    .word.leaving {
      animation: word-out 650ms ease-in-out both;
    }
    .word.entering {
      animation: word-in 1000ms 680ms cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    .game.leaving {
      animation:
        eject 1000ms cubic-bezier(0.45, 0, 0.55, 1) both,
        fade-out 600ms 350ms ease-in-out both;
    }
    .game.entering {
      animation:
        insert 1500ms 700ms cubic-bezier(0.4, 0, 0.15, 1) both,
        fade-in 700ms 700ms ease-out both;
    }
    .info.booting {
      animation: fade-in 700ms 1700ms ease-out both;
    }

    @keyframes word-out {
      to {
        opacity: 0;
        transform: translateY(-25%);
        visibility: hidden;
      }
    }
    @keyframes word-in {
      from {
        opacity: 0;
        transform: translateY(25%);
      }
    }
    @keyframes eject {
      to {
        transform: translateY(var(--lift));
      }
    }
    @keyframes insert {
      from {
        transform: translateY(var(--lift));
      }
    }
    @keyframes fade-out {
      to {
        opacity: 0;
        visibility: hidden;
      }
    }
    @keyframes fade-in {
      from {
        opacity: 0;
      }
    }

    /* The words and products still change, without movement. */
    @media (prefers-reduced-motion: reduce) {
      .word,
      .game,
      .info {
        animation: none !important;
      }
      .leaving {
        visibility: hidden;
      }
    }
  `,
})
export class Hero {
  private store = inject(EcommerceStore);

  slides = computed(() =>
    HERO_SLIDES.flatMap(({ word, productId }) => {
      const product = this.store.products().find((p) => p.id === productId);
      return product ? [{ word, product }] : [];
    }),
  );
  active = signal(0);
  previous = signal<number | null>(null);
  current = computed(() => this.slides()[this.active()]?.product);
  fullTitle = computed(() => {
    const words = this.slides().map((s) => s.word);
    return `Gear for every ${new Intl.ListFormat('en', { type: 'conjunction' }).format(words)}.`;
  });
  storeRating = computed(() => summarizeReviews(this.store.products().flatMap((p) => p.reviews)));

  /** Off until the browser is ready, and left off for people who prefer reduced motion. */
  playing = signal(false);
  /** Hovering or focusing the cartridge holds it, so it does not change under the pointer. */
  held = signal(false);

  constructor() {
    afterNextRender(() => {
      this.playing.set(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    });
    effect((onCleanup) => {
      const active = this.active();
      const total = this.slides().length;
      if (!this.playing() || this.held() || total < 2) return;
      const timer = setTimeout(() => {
        this.previous.set(active);
        this.active.set((active + 1) % total);
      }, SLIDE_MS);
      onCleanup(() => clearTimeout(timer));
    });
  }

  stateOf(index: number) {
    if (index === this.active()) return this.previous() === null ? '' : 'entering';
    return index === this.previous() ? 'leaving' : 'idle';
  }
}
