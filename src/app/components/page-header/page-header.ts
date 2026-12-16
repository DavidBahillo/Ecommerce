import { Component, input } from '@angular/core';
import { BackButton } from '../back-button/back-button';

/** Same header on every inner page: back link, title and an optional subtitle. */
@Component({
  selector: 'app-page-header',
  imports: [BackButton],
  template: `
    <app-back-button [navigateTo]="backTo()">{{ backLabel() }}</app-back-button>
    <div class="mt-2 mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
      <h1 class="text-3xl font-bold sm:text-4xl">{{ title() }}</h1>
      @if (subtitle()) {
        <p class="text-muted">{{ subtitle() }}</p>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class PageHeader {
  title = input.required<string>();
  subtitle = input<string>();
  backTo = input('/products/all');
  backLabel = input('Continue shopping');
}
