import { Component, input } from '@angular/core';

@Component({
  selector: 'app-stock-status',
  template: `
    @if (inStock()) {
      <span class="inline-flex items-center gap-1.5 text-sm font-medium text-success">
        <span class="h-2 w-2 rounded-full bg-success" aria-hidden="true"></span>
        In stock
      </span>
    } @else {
      <span class="inline-flex items-center gap-1.5 text-sm font-medium text-danger">
        <span class="h-2 w-2 rounded-full bg-danger" aria-hidden="true"></span>
        Out of stock
      </span>
    }
  `,
})
export class StockStatus {
  inStock = input(false);
}
