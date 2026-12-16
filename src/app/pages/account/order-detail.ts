import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { EcommerceStore } from '../../ecommerce-store';
import { PageHeader } from '../../components/page-header/page-header';
import { EmptyState } from '../../components/empty-state/empty-state';
import { OrderDetails } from '../../components/order-details/order-details';

@Component({
  selector: 'app-order-detail',
  imports: [PageHeader, EmptyState, OrderDetails, RouterLink, MatButton],
  template: `
    <div class="mx-auto max-w-[1200px] px-4 py-6">
      @if (order(); as order) {
        <app-page-header [title]="'Order ' + order.id" backTo="/account/orders" backLabel="Your orders" />
        <app-order-details [order]="order">
          <div orderActions class="mt-6 flex flex-col gap-3">
            <a matButton="outlined" routerLink="/contact">Get help with this order</a>
          </div>
        </app-order-details>
      } @else {
        <app-page-header title="Order not found" backTo="/account/orders" backLabel="Your orders" />
        <app-empty-state
          icon="receipt_long"
          title="We could not find that order"
          message="It may belong to another account. Sign in with the account you used to place it."
        >
          <a matButton="filled" routerLink="/account/orders">See your orders</a>
        </app-empty-state>
      }
    </div>
  `,
})
export default class OrderDetail {
  orderId = input.required<string>();
  store = inject(EcommerceStore);
  order = computed(() => this.store.userOrders().find((o) => o.id === this.orderId()));

  constructor() {
    effect(() => this.store.setPageSeoTags(`Order ${this.orderId()}`, 'Order details.'));
  }
}
