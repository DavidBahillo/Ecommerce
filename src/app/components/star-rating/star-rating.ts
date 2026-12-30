import { Component, computed, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-star-rating',
  imports: [MatIcon],
  template: `
    <div class="flex items-center gap-2">
      <span class="flex items-center" [class]="tone() === 'muted' ? 'text-muted' : 'text-rating'" role="img" [attr.aria-label]="label()">
        @for (star of stars(); track $index) {
          <mat-icon class="star" [class.empty]="star === 'star_border'" aria-hidden="true">{{ star }}</mat-icon>
        }
      </span>
      <span class="text-sm text-muted"><ng-content /></span>
    </div>
  `,
  styles: `
    .star {
      font-size: 18px;
      width: 18px;
      height: 18px;
    }
    .star.empty {
      color: var(--color-line);
    }
  `,
})
export class StarRating {
  rating = input.required<number>();
  /** `muted` draws grey stars, for the rating line under a product title. */
  tone = input<'rating' | 'muted'>('rating');

  /** Rounded to the nearest half star, so 4.3 shows 4½ and 4.8 shows 5. */
  stars = computed(() => {
    const halves = Math.round(this.rating() * 2);
    return Array.from({ length: 5 }, (_, i) => {
      if (halves >= (i + 1) * 2) return 'star';
      if (halves === i * 2 + 1) return 'star_half';
      return 'star_border';
    });
  });

  label = computed(() => `Rated ${this.rating().toFixed(1)} out of 5`);
}
