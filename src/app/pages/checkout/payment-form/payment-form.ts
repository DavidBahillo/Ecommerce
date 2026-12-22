import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';
import { ViewPanel } from '../../../directives/view-panel';

@Component({
  selector: 'app-payment-form',
  imports: [MatIcon, MatRadioGroup, MatRadioButton, ViewPanel],
  template: `
    <section appViewPanel aria-labelledby="payment-title">
      <h2 id="payment-title" class="mb-4 flex items-center gap-2 text-2xl font-bold">
        <mat-icon class="text-muted" aria-hidden="true">payment</mat-icon>
        Payment
      </h2>
      <mat-radio-group value="stripe" aria-label="Payment method">
        <mat-radio-button value="stripe">
          <span class="inline-flex items-center rounded border border-line bg-surface px-2 py-1">
            <img src="stripe-logo.png" alt="Stripe" class="h-5 w-auto" />
          </span>
        </mat-radio-button>
      </mat-radio-group>
      <p class="mt-3 text-sm text-muted">Demo checkout: no card is charged.</p>
    </section>
  `,
})
export class PaymentForm {}
