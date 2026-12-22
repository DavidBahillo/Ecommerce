import { Component, inject } from '@angular/core';
import { openAuthDialog } from '../../components/auth-dialog/open-auth-dialog';
import { CurrencyPipe, DatePipe, NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { EcommerceStore } from '../../ecommerce-store';
import { PageHeader } from '../../components/page-header/page-header';
import { EmptyState } from '../../components/empty-state/empty-state';

@Component({
  selector: 'app-orders',
  imports: [PageHeader, EmptyState, RouterLink, MatButton, MatIcon, CurrencyPipe, DatePipe, NgOptimizedImage],
  template: `
    <div class="mx-auto max-w-[1200px] px-4 py-6">
      <app-page-header title="Your orders" [subtitle]="store.user() ? store.user()!.email : undefined" />

      @if (!store.user()) {
        <app-empty-state icon="lock" title="Sign in to see your orders" message="Your order history is saved to your account.">
          <button matButton="filled" (click)="signIn()">Sign in</button>
        </app-empty-state>
      } @else if (store.userOrders().length) {
        <ul class="flex flex-col gap-4">
          @for (order of store.userOrders(); track order.id) {
            <li>
              <a
                [routerLink]="['/account/orders', order.id]"
                class="group flex flex-col gap-4 rounded border border-line bg-surface p-5 transition-colors hover:border-primary sm:flex-row sm:items-center"
              >
                <div class="flex -space-x-3">
                  @for (item of order.items.slice(0, 3); track item.product.id) {
                    <img
                      [ngSrc]="item.product.imageUrl"
                      width="56"
                      height="56"
                      alt=""
                      class="h-14 w-14 rounded border-2 border-surface object-cover"
                    />
                  }
                </div>
                <div class="min-w-0 flex-1">
                  <p class="font-display text-lg font-bold">{{ order.id }}</p>
                  <p class="text-sm text-muted">
                    {{ order.placedAt | date: 'MMM d, y' }}, {{ order.items.length }}
                    {{ order.items.length === 1 ? 'product' : 'products' }}
                  </p>
                </div>
                <span class="inline-flex items-center gap-1.5 text-sm font-semibold text-success">
                  <span class="h-2 w-2 rounded-full bg-success" aria-hidden="true"></span>
                  Paid
                </span>
                <span class="font-display text-xl font-bold tabular-nums">{{ order.total | currency }}</span>
                <mat-icon class="!hidden text-muted group-hover:text-primary sm:!block" aria-hidden="true">chevron_right</mat-icon>
              </a>
            </li>
          }
        </ul>
      } @else {
        <app-empty-state icon="receipt_long" title="No orders yet" message="When you place an order, it will show up here.">
          <a matButton="filled" routerLink="/products/all">Browse all gear</a>
        </app-empty-state>
      }
    </div>
  `,
})
export default class Orders {
  store = inject(EcommerceStore);
  private dialog = inject(MatDialog);

  constructor() {
    this.store.setPageSeoTags('Your orders', 'Your Side Quest Supply order history.');
  }

  async signIn() {
    openAuthDialog(this.dialog, { reason: 'orders' });
  }
}
