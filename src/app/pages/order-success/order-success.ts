import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { EcommerceStore } from '../../ecommerce-store';
import { EmptyState } from '../../components/empty-state/empty-state';
import { OrderDetails } from '../../components/order-details/order-details';
import { DELIVERY_DAYS, PROCESSING_DAYS } from '../../models/policies';

@Component({
  selector: 'app-order-success',
  imports: [EmptyState, OrderDetails, RouterLink, MatButton, MatIcon],
  template: `
    <div class="mx-auto max-w-[1200px] px-4 py-10">
      @if (store.lastOrder(); as order) {
        <div class="mb-8 flex items-start gap-4">
          <span class="cartridge flex h-14 w-14 shrink-0 items-center justify-center bg-success text-night [--notch:14px]">
            <mat-icon aria-hidden="true">check</mat-icon>
          </span>
          <div>
            <h1 class="text-3xl font-bold sm:text-4xl">Order placed</h1>
            <p class="mt-1 text-muted">
              Thanks, {{ order.shippingAddress.firstName }}. Your order ships in {{ processingDays }} business days and
              arrives {{ deliveryDays }} business days later.
            </p>
          </div>
        </div>
        <app-order-details [order]="order">
          <div orderActions class="mt-6 flex flex-col gap-3">
            <a matButton="filled" routerLink="/products/all">Keep shopping</a>
            <a matButton="outlined" routerLink="/account/orders">Your orders</a>
          </div>
        </app-order-details>
      } @else {
        <app-empty-state icon="receipt_long" title="No recent order" message="Orders you place in this browser show up here.">
          <a matButton="filled" routerLink="/products/all">Browse all gear</a>
        </app-empty-state>
      }
    </div>
  `,
})
export default class OrderSuccess {
  store = inject(EcommerceStore);
  readonly processingDays = PROCESSING_DAYS;
  readonly deliveryDays = DELIVERY_DAYS;

  constructor() {
    this.store.setPageSeoTags('Order placed', 'Your Side Quest Supply order confirmation.');
  }
}
