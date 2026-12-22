import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-search-box',
  imports: [MatIcon],
  template: `
    <form role="search" class="relative" (submit)="search($event, field.value)">
      <label [attr.for]="inputId()" class="sr-only">Search products</label>
      <mat-icon class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true"
        >search</mat-icon
      >
      <input
        #field
        [id]="inputId()"
        type="search"
        name="q"
        [value]="initial()"
        placeholder="Search gear"
        autocomplete="off"
        class="h-10 w-full rounded border border-line-strong bg-page pl-10 pr-3 text-ink placeholder:text-muted transition-colors hover:border-gray-700 focus:border-focus focus:bg-surface focus:outline-none"
      />
    </form>
  `,
})
export class SearchBox {
  inputId = input('site-search');
  initial = input('');
  private router = inject(Router);

  search(event: Event, value: string) {
    event.preventDefault();
    const q = value.trim();
    this.router.navigate(['/search'], { queryParams: q ? { q } : {} });
  }
}
