import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';

/** Heading for a home/landing section, with an optional "view all" link. */
@Component({
  selector: 'app-section-heading',
  imports: [RouterLink, MatIcon],
  template: `
    <div class="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 class="text-3xl font-bold sm:text-4xl">{{ title() }}</h2>
        @if (subtitle()) {
          <p class="mt-1 text-muted">{{ subtitle() }}</p>
        }
      </div>
      @if (link()) {
        <a [routerLink]="link()" class="inline-flex items-center gap-1 font-semibold text-link hover:underline">
          {{ linkLabel() }}
          <mat-icon class="small" aria-hidden="true">chevron_right</mat-icon>
        </a>
      }
    </div>
  `,
})
export class SectionHeading {
  title = input.required<string>();
  subtitle = input<string>();
  link = input<string>();
  linkLabel = input('View all');
}
