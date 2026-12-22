import { Component, computed, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ViewPanel } from '../../directives/view-panel';
import { FREE_SHIPPING_THRESHOLD, OrderTotals, TAX_RATE } from '../../models/cart';

/** Order totals panel. Receives the totals computed by the store so every page shows the same numbers. */
@Component({
  selector: 'app-summarize-order',
  imports: [ViewPanel, CurrencyPipe],
  template: `
    <section appViewPanel aria-labelledby="summary-title">
      <h2 id="summary-title" class="mb-4 text-2xl font-bold">Order summary</h2>
      <ng-content select="[summaryItems]" />
      <dl class="flex flex-col gap-2">
        <div class="flex justify-between gap-3">
          <dt class="text-muted">Subtotal</dt>
          <dd class="tabular-nums">{{ totals().subtotal | currency }}</dd>
        </div>
        <div class="flex justify-between gap-3">
          <dt class="text-muted">Shipping</dt>
          <dd class="tabular-nums">{{ totals().shipping === 0 ? 'Free' : (totals().shipping | currency) }}</dd>
        </div>
        <div class="flex justify-between gap-3">
          <dt class="text-muted">Estimated tax ({{ taxPercent }}%)</dt>
          <dd class="tabular-nums">{{ totals().tax | currency }}</dd>
        </div>
        <div class="mt-2 flex justify-between gap-3 border-t border-line pt-3 text-lg font-bold">
          <dt>Total</dt>
          <dd class="font-display text-2xl tabular-nums">{{ totals().total | currency }}</dd>
        </div>
      </dl>
      @if (amountToFreeShipping() > 0) {
        <p class="mt-3 text-sm text-secondary">
          Add {{ amountToFreeShipping() | currency }} more for free shipping.
        </p>
      }
      <ng-content select="[actionButton]" />
    </section>
  `,
})
export class SummarizeOrder {
  totals = input.required<OrderTotals>();
  readonly taxPercent = TAX_RATE * 100;
  amountToFreeShipping = computed(() => {
    const subtotal = this.totals().subtotal;
    return subtotal > 0 && subtotal < FREE_SHIPPING_THRESHOLD ? FREE_SHIPPING_THRESHOLD - subtotal : 0;
  });
}
