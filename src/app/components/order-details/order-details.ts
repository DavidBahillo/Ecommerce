import { Component, computed, input } from '@angular/core';
import { CurrencyPipe, DatePipe, NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ViewPanel } from '../../directives/view-panel';
import { Order } from '../../models/order';
import { SummarizeOrder } from '../summarize-order/summarize-order';

/** Order body shared by the confirmation page and the order history detail. */
@Component({
  selector: 'app-order-details',
  imports: [ViewPanel, SummarizeOrder, RouterLink, CurrencyPipe, DatePipe, NgOptimizedImage],
  template: `
    <div class="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
      <section appViewPanel class="lg:col-span-2" aria-labelledby="order-items-title">
        <dl class="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <dt class="text-sm text-muted">Order number</dt>
            <dd class="font-display text-lg font-bold">{{ order().id }}</dd>
          </div>
          <div>
            <dt class="text-sm text-muted">Placed on</dt>
            <dd class="font-semibold">{{ order().placedAt | date: 'MMM d, y, h:mm a' }}</dd>
          </div>
          <div>
            <dt class="text-sm text-muted">Ships to</dt>
            <dd class="font-semibold">
              {{ order().shippingAddress.firstName }} {{ order().shippingAddress.lastName }}<br />
              {{ order().shippingAddress.address }}, {{ order().shippingAddress.city }},
              {{ order().shippingAddress.state }} {{ order().shippingAddress.zipCode }}
            </dd>
          </div>
        </dl>
        <h2 id="order-items-title" class="mb-3 text-xl font-bold">Items ({{ itemCount() }})</h2>
        <ul class="flex flex-col">
          @for (item of order().items; track item.product.id) {
            <li class="flex items-center gap-4 border-b border-bezel py-3 last:border-b-0">
              <img
                [ngSrc]="item.product.imageUrl"
                width="56"
                height="56"
                alt=""
                class="cartridge h-14 w-14 shrink-0 object-cover [--notch:10px]"
              />
              <div class="min-w-0 flex-1">
                <a [routerLink]="['/product', item.product.id]" class="font-semibold hover:underline">
                  {{ item.product.name }}
                </a>
                <p class="text-sm text-muted">{{ item.quantity }} × {{ item.product.price | currency }}</p>
              </div>
              <span class="shrink-0 font-semibold tabular-nums">
                {{ item.product.price * item.quantity | currency }}
              </span>
            </li>
          }
        </ul>
      </section>

      <app-summarize-order [totals]="order()">
        <ng-container ngProjectAs="[actionButton]">
          <ng-content select="[orderActions]" />
        </ng-container>
      </app-summarize-order>
    </div>
  `,
})
export class OrderDetails {
  order = input.required<Order>();
  itemCount = computed(() => this.order().items.reduce((acc, item) => acc + item.quantity, 0));
}
