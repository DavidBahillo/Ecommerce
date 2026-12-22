import { Directive } from '@angular/core';

/** Standard content panel used across cart, checkout, product detail and order pages. */
@Directive({
  selector: '[appViewPanel]',
  host: {
    class: 'block rounded border border-line bg-surface p-4 sm:p-6',
  },
})
export class ViewPanel {}
