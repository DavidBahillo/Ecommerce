import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormControl, FormGroup, NonNullableFormBuilder, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { EcommerceStore } from '../../ecommerce-store';
import { ShippingAddress } from '../../models/order';
import { PageHeader } from '../../components/page-header/page-header';
import { EmptyState } from '../../components/empty-state/empty-state';
import { SummarizeOrder } from '../../components/summarize-order/summarize-order';
import { ShippingForm } from './shipping-form/shipping-form';
import { PaymentForm } from './payment-form/payment-form';

export type ShippingFormGroup = FormGroup<{ [K in keyof ShippingAddress]: FormControl<string> }>;

@Component({
  selector: 'app-checkout',
  imports: [PageHeader, EmptyState, ShippingForm, PaymentForm, SummarizeOrder, MatButton, MatIcon, RouterLink, CurrencyPipe],
  template: `
    <div class="mx-auto max-w-[1200px] px-4 py-6">
      <app-page-header title="Checkout" backTo="/cart" backLabel="Back to cart" />

      @if (store.cartItems().length) {
        <div class="grid grid-cols-1 items-start gap-6 lg:grid-cols-5">
          <div class="flex flex-col gap-6 lg:col-span-3">
            <app-shipping-form [form]="shippingForm" />
            <app-payment-form />
          </div>
          <app-summarize-order class="lg:sticky lg:top-20 lg:col-span-2" [totals]="store.totals()">
            <ul summaryItems class="mb-4 flex flex-col gap-2 border-b border-bezel pb-4 text-sm">
              @for (item of store.cartItems(); track item.product.id) {
                <li class="flex justify-between gap-3">
                  <span class="min-w-0">{{ item.product.name }} <span class="text-muted">× {{ item.quantity }}</span></span>
                  <span class="shrink-0 tabular-nums">{{ item.product.price * item.quantity | currency }}</span>
                </li>
              }
            </ul>
            <button
              actionButton
              matButton="filled"
              class="mt-6 w-full"
              [disabled]="store.loading()"
              (click)="placeOrder()"
            >
              <mat-icon>lock</mat-icon>
              {{ store.loading() ? 'Placing order…' : 'Pay ' + (store.totals().total | currency) }}
            </button>
          </app-summarize-order>
        </div>
      } @else {
        <app-empty-state
          icon="shopping_cart"
          title="Nothing to check out"
          message="Your cart is empty. Add a product to start an order."
        >
          <a matButton="filled" routerLink="/products/all">Browse all gear</a>
        </app-empty-state>
      }
    </div>
  `,
})
export default class Checkout {
  store = inject(EcommerceStore);
  private fb = inject(NonNullableFormBuilder);

  shippingForm: ShippingFormGroup = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    address: ['', Validators.required],
    city: ['', Validators.required],
    state: ['', Validators.required],
    zipCode: ['', [Validators.required, Validators.pattern(/^\d{5}$/)]],
  });

  constructor() {
    this.store.setPageSeoTags('Checkout', 'Enter your shipping details and place your order.');
  }

  placeOrder() {
    if (this.shippingForm.invalid) {
      this.shippingForm.markAllAsTouched();
      return;
    }
    this.store.placeOrder(this.shippingForm.getRawValue());
  }
}
