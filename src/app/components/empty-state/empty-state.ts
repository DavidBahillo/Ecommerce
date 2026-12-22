import { Component, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

/** Shared empty state: icon, title, one line of guidance and a projected action. */
@Component({
  selector: 'app-empty-state',
  imports: [MatIcon],
  template: `
    <div class="flex flex-col items-center px-4 py-16 text-center">
      <span class="cartridge mb-5 flex h-16 w-16 items-center justify-center bg-primary-soft text-primary">
        <mat-icon aria-hidden="true">{{ icon() }}</mat-icon>
      </span>
      @if (pageTitle()) {
        <h1 class="mb-2 text-2xl font-bold">{{ title() }}</h1>
      } @else {
        <h2 class="mb-2 text-2xl font-bold">{{ title() }}</h2>
      }
      <p class="mb-6 max-w-md text-muted">{{ message() }}</p>
      <ng-content />
    </div>
  `,
})
export class EmptyState {
  icon = input.required<string>();
  title = input.required<string>();
  message = input.required<string>();
  /** Use when the empty state is the whole page, so its title is the page heading. */
  pageTitle = input(false);
}
