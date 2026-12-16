import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NewsletterForm } from '../../components/newsletter-form/newsletter-form';
import { SHOP_SECTIONS } from '../../models/products';
import { SUPPORT_EMAIL } from '../../models/policies';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, NewsletterForm],
  template: `
    <footer class="mt-16 border-t border-bezel bg-panel/40">
      <div class="mx-auto grid max-w-[1200px] grid-cols-2 gap-10 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div class="col-span-2 max-w-sm md:col-span-1">
          <img src="logo.svg" alt="Side Quest Supply" class="h-10 w-auto" width="257" height="64" />
          <p class="mt-4 text-sm text-muted">
            Gaming gear, apparel and collectibles, picked by players and shipped from Portland, Oregon.
          </p>
          <app-newsletter-form class="mt-5" />
        </div>

        @for (column of columns; track column.title) {
          <nav [attr.aria-label]="column.title">
            <h2 class="mb-3 font-sans text-sm font-semibold text-ink">{{ column.title }}</h2>
            <ul class="flex flex-col gap-2 text-sm">
              @for (link of column.links; track link.label) {
                <li>
                  <a
                    [routerLink]="link.link"
                    [fragment]="link.fragment"
                    class="text-muted transition-colors hover:text-ink"
                    >{{ link.label }}</a
                  >
                </li>
              }
            </ul>
          </nav>
        }
      </div>
      <div class="border-t border-bezel">
        <div
          class="mx-auto flex max-w-[1200px] flex-col gap-2 px-4 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between"
        >
          <span>© 2026 Side Quest Supply. A portfolio demo store: no real orders, payments or emails.</span>
          <span>Questions? {{ supportEmail }}</span>
        </div>
      </div>
    </footer>
  `,
})
export class Footer {
  readonly supportEmail = SUPPORT_EMAIL;
  readonly columns: { title: string; links: { label: string; link: string; fragment?: string }[] }[] = [
    {
      title: 'Shop',
      links: SHOP_SECTIONS.map((s) => ({ label: s.label, link: `/products/${s.slug}` })),
    },
    {
      title: 'Help',
      links: [
        { label: 'Help center', link: '/help' },
        { label: 'Shipping', link: '/help', fragment: 'shipping' },
        { label: 'Returns', link: '/help', fragment: 'returns' },
        { label: 'Your orders', link: '/account/orders' },
        { label: 'Contact us', link: '/contact' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About us', link: '/about' },
        { label: 'Privacy policy', link: '/legal/privacy' },
        { label: 'Terms of sale', link: '/legal/terms' },
        { label: 'Cookies and storage', link: '/legal/cookies' },
      ],
    },
  ];
}
