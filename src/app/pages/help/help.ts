import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { EcommerceStore } from '../../ecommerce-store';
import {
  DELIVERY_DAYS,
  FREE_SHIPPING_THRESHOLD,
  PROCESSING_DAYS,
  RETURN_DAYS,
  SHIPPING_FEE,
  SUPPORT_EMAIL,
  SUPPORT_HOURS,
  TAX_RATE,
  WARRANTY_YEARS,
} from '../../models/policies';

type Faq = { q: string; a: string };
type Topic = { id: string; icon: string; title: string; faqs: Faq[] };

const money = (value: number, digits = '1.2-2') =>
  new CurrencyPipe('en-US').transform(value, 'USD', 'symbol', digits) ?? '';

const TOPICS: Topic[] = [
  {
    id: 'orders',
    icon: 'receipt_long',
    title: 'Orders',
    faqs: [
      {
        q: 'How do I place an order?',
        a: 'Add products to your cart, open the cart and select Go to checkout. Sign in or create an account, enter your shipping address and pay.',
      },
      {
        q: 'Where can I see my orders?',
        a: 'Sign in and open Your orders from the account menu. Each order shows its items, totals and shipping address.',
      },
      {
        q: 'Can I change or cancel an order?',
        a: `Contact us within 12 hours of placing it at ${SUPPORT_EMAIL} and we will update or cancel it before it ships.`,
      },
    ],
  },
  {
    id: 'shipping',
    icon: 'local_shipping',
    title: 'Shipping',
    faqs: [
      {
        q: 'How much does shipping cost?',
        a: `Shipping is free on orders of ${money(FREE_SHIPPING_THRESHOLD, '1.0-0')} or more. Smaller orders pay a flat ${money(SHIPPING_FEE)}.`,
      },
      {
        q: 'How long does delivery take?',
        a: `Orders leave our Portland warehouse in ${PROCESSING_DAYS} business days and arrive ${DELIVERY_DAYS} business days later.`,
      },
      {
        q: 'Where do you ship?',
        a: 'We currently ship to all 50 US states. International shipping is on our list for next year.',
      },
    ],
  },
  {
    id: 'returns',
    icon: 'autorenew',
    title: 'Returns and warranty',
    faqs: [
      {
        q: 'What is your return policy?',
        a: `You can return any unused item within ${RETURN_DAYS} days of delivery for a full refund. Email us your order number and we will send a prepaid label.`,
      },
      {
        q: 'When will I get my refund?',
        a: 'Refunds go back to your original payment method within 5 business days of the return reaching us.',
      },
      {
        q: 'What does the warranty cover?',
        a: `Hardware and peripherals include a ${WARRANTY_YEARS}-year warranty against manufacturing defects. We repair or replace the item at no cost.`,
      },
    ],
  },
  {
    id: 'payment',
    icon: 'payment',
    title: 'Payment and pricing',
    faqs: [
      {
        q: 'Which payment methods do you accept?',
        a: 'Checkout is handled by Stripe, which accepts major credit and debit cards.',
      },
      {
        q: 'Why is tax added at checkout?',
        a: `Prices are shown before tax. Checkout adds an estimated sales tax of ${TAX_RATE * 100}% to the subtotal.`,
      },
      {
        q: 'How do sale prices work?',
        a: 'Products on sale show the original price crossed out and the discount next to it. Sale prices apply while stock lasts.',
      },
    ],
  },
  {
    id: 'account',
    icon: 'person',
    title: 'Account',
    faqs: [
      {
        q: 'Do I need an account to shop?',
        a: 'You can browse, save a wishlist and fill your cart without one. You need to sign in to check out and to write reviews.',
      },
      {
        q: 'How do I write a review?',
        a: 'Open a product page, scroll to Customer reviews and select Write a review. Your review updates the product rating right away.',
      },
    ],
  },
];

@Component({
  selector: 'app-help',
  imports: [RouterLink, MatButton, MatIcon, MatExpansionModule],
  template: `
    <div class="mx-auto max-w-[1200px] px-4 py-10">
      <h1 class="text-4xl font-bold sm:text-5xl">Help center</h1>
      <p class="mt-3 max-w-xl text-muted">Answers about orders, shipping, returns and your account.</p>

      <nav class="mt-8 flex flex-wrap gap-2" aria-label="Help topics">
        @for (topic of topics; track topic.id) {
          <a
            routerLink="/help"
            [fragment]="topic.id"
            class="inline-flex items-center gap-2 rounded border border-line bg-surface px-4 py-2 font-semibold transition-colors hover:border-primary hover:text-primary"
          >
            <mat-icon class="small text-primary" aria-hidden="true">{{ topic.icon }}</mat-icon>
            {{ topic.title }}
          </a>
        }
      </nav>

      <div class="mt-12 grid gap-12 lg:grid-cols-[1fr_320px]">
        <div class="flex flex-col gap-12">
          @for (topic of topics; track topic.id) {
            <section [id]="topic.id" class="scroll-mt-24" [attr.aria-labelledby]="topic.id + '-title'">
              <h2 [id]="topic.id + '-title'" class="mb-4 text-2xl font-bold">{{ topic.title }}</h2>
              <mat-accordion multi>
                @for (faq of topic.faqs; track faq.q) {
                  <mat-expansion-panel class="!rounded !border !border-line !bg-surface !shadow-none">
                    <mat-expansion-panel-header>
                      <mat-panel-title class="!font-semibold">{{ faq.q }}</mat-panel-title>
                    </mat-expansion-panel-header>
                    <p class="text-muted">{{ faq.a }}</p>
                  </mat-expansion-panel>
                }
              </mat-accordion>
            </section>
          }
        </div>

        <aside class="self-start rounded border border-line bg-surface p-6 lg:sticky lg:top-24">
          <h2 class="text-xl font-bold">Still need help?</h2>
          <p class="mt-2 text-muted">Our team answers {{ supportHours }}, usually within one business day.</p>
          <p class="mt-4 font-semibold">{{ supportEmail }}</p>
          <a matButton="filled" routerLink="/contact" class="mt-5 w-full">Contact us</a>
          @if (store.user()) {
            <a matButton="outlined" routerLink="/account/orders" class="mt-3 w-full">Your orders</a>
          }
        </aside>
      </div>
    </div>
  `,
})
export default class Help {
  store = inject(EcommerceStore);
  readonly topics = TOPICS;
  readonly supportEmail = SUPPORT_EMAIL;
  readonly supportHours = SUPPORT_HOURS;

  constructor() {
    this.store.setPageSeoTags('Help center', 'Answers about orders, shipping, returns and your account.');
  }
}
