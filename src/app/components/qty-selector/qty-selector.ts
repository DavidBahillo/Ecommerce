import { Component, input, output } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-qty-selector',
  imports: [MatIconButton, MatIcon],
  template: `
    <div
      class="inline-flex items-center rounded border"
      [class]="disabled() ? 'border-line bg-subtle' : 'border-line-strong'"
      role="group"
      [attr.aria-label]="label()"
      [attr.aria-disabled]="disabled() || null"
    >
      <button
        matIconButton
        class="small"
        aria-label="Decrease quantity"
        [disabled]="disabled() || quantity() <= 1"
        (click)="update(quantity() - 1)"
      >
        <mat-icon>remove</mat-icon>
      </button>
      <input
        type="number"
        min="1"
        max="99"
        inputmode="numeric"
        aria-label="Quantity"
        class="w-12 bg-transparent text-center font-semibold [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none disabled:cursor-default disabled:text-gray-600"
        [disabled]="disabled()"
        [value]="quantity()"
        (change)="onInput($any($event.target).value)"
      />
      <button
        matIconButton
        class="small"
        aria-label="Increase quantity"
        [disabled]="disabled() || quantity() >= 99"
        (click)="update(quantity() + 1)"
      >
        <mat-icon>add</mat-icon>
      </button>
    </div>
  `,
})
export class QtySelector {
  quantity = input(1);
  label = input('Quantity');
  disabled = input(false);
  qtyUpdate = output<number>();

  update(quantity: number) {
    this.qtyUpdate.emit(Math.min(99, Math.max(1, Math.floor(quantity))));
  }

  onInput(rawValue: string) {
    const parsed = Number(rawValue);
    if (Number.isFinite(parsed)) this.update(parsed);
  }
}
