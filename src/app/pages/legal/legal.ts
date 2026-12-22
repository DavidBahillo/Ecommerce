import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { EcommerceStore } from '../../ecommerce-store';
import { EmptyState } from '../../components/empty-state/empty-state';
import { RETURN_DAYS, SUPPORT_EMAIL, TAX_RATE, WARRANTY_YEARS } from '../../models/policies';

type LegalDoc = { slug: string; title: string; updated: string; sections: { heading: string; body: string[] }[] };

const DOCS: LegalDoc[] = [
  {
    slug: 'privacy',
    title: 'Privacy policy',
    updated: 'December 1, 2026',
    sections: [
      {
        heading: 'This is a demo store',
        body: [
          'Side Quest Supply is a portfolio project. No real orders, payments or emails are processed, and nothing you type is sent to a server.',
        ],
      },
      {
        heading: 'What we store',
        body: [
          'Your cart, wishlist, the reviews you write, your orders and your sign-in details (name and email) are saved in your browser’s local storage so they are still there when you come back.',
          'Passwords are never stored.',
        ],
      },
      {
        heading: 'Third parties',
        body: [
          'Product photos load from Unsplash and fonts load from Google Fonts. Those services receive your IP address when your browser requests the files.',
        ],
      },
      {
        heading: 'Deleting your data',
        body: ['Clear this site’s data in your browser settings to remove everything stored locally.'],
      },
    ],
  },
  {
    slug: 'terms',
    title: 'Terms of sale',
    updated: 'December 1, 2026',
    sections: [
      {
        heading: 'Prices',
        body: [
          `Prices are in US dollars and exclude sales tax. An estimated tax of ${TAX_RATE * 100}% is added at checkout. Sale prices apply while stock lasts.`,
        ],
      },
      {
        heading: 'Returns',
        body: [`Unused items can be returned within ${RETURN_DAYS} days of delivery for a full refund to the original payment method.`],
      },
      {
        heading: 'Warranty',
        body: [`Hardware and peripherals carry a ${WARRANTY_YEARS}-year warranty against manufacturing defects.`],
      },
      {
        heading: 'Contact',
        body: [`Questions about these terms can be sent to ${SUPPORT_EMAIL}.`],
      },
    ],
  },
  {
    slug: 'cookies',
    title: 'Cookies and storage',
    updated: 'December 1, 2026',
    sections: [
      {
        heading: 'No tracking cookies',
        body: ['This site does not set advertising or analytics cookies, so there is no cookie banner to dismiss.'],
      },
      {
        heading: 'Local storage',
        body: [
          'We use your browser’s local storage to remember your cart, wishlist, reviews, orders and sign-in. It stays on your device and is never shared.',
        ],
      },
    ],
  },
];

@Component({
  selector: 'app-legal',
  imports: [RouterLink, MatButton, EmptyState],
  template: `
    <div class="mx-auto grid max-w-[1200px] gap-10 px-4 py-10 lg:grid-cols-[220px_1fr]">
      <nav aria-label="Legal" class="lg:sticky lg:top-24 lg:self-start">
        <ul class="flex flex-wrap gap-2 lg:flex-col">
          @for (doc of docs; track doc.slug) {
            <li>
              <a
                [routerLink]="['/legal', doc.slug]"
                class="state-layer block rounded px-3 py-2 font-semibold"
                [class]="doc.slug === page() ? 'bg-primary-soft text-primary' : 'text-muted hover:text-ink'"
                [attr.aria-current]="doc.slug === page() ? 'page' : null"
                >{{ doc.title }}</a
              >
            </li>
          }
        </ul>
      </nav>

      @if (doc(); as doc) {
        <article class="max-w-prose">
          <h1 class="text-4xl font-bold">{{ doc.title }}</h1>
          <p class="mt-2 text-sm text-muted">Last updated {{ doc.updated }}</p>
          @for (section of doc.sections; track section.heading) {
            <h2 class="mt-8 text-xl font-bold">{{ section.heading }}</h2>
            @for (paragraph of section.body; track $index) {
              <p class="mt-3 text-muted">{{ paragraph }}</p>
            }
          }
        </article>
      } @else {
        <app-empty-state icon="description" title="Page not found" [pageTitle]="true" message="Choose one of the documents on this page.">
          <a matButton="filled" routerLink="/legal/privacy">Privacy policy</a>
        </app-empty-state>
      }
    </div>
  `,
})
export default class Legal {
  page = input.required<string>();
  store = inject(EcommerceStore);
  readonly docs = DOCS;
  doc = computed(() => DOCS.find((d) => d.slug === this.page()));

  constructor() {
    effect(() => {
      const doc = this.doc();
      if (doc) this.store.setPageSeoTags(doc.title, `${doc.title} for Side Quest Supply.`);
      else this.store.setPageSeoTags('Page not found', 'This page does not exist.');
    });
  }
}
