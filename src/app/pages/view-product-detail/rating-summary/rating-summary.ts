import { Component, computed, input } from '@angular/core';
import { Product, summarizeReviews } from '../../../models/products';
import { StarRating } from '../../../components/star-rating/star-rating';

@Component({
  selector: 'app-rating-summary',
  imports: [StarRating],
  template: `
    <div class="flex flex-col gap-5">
      <div>
        <div class="font-display text-5xl font-bold">{{ summary().average.toFixed(1) }}</div>
        <app-star-rating class="mt-1" [rating]="summary().average" />
        <p class="mt-1 text-sm text-muted">
          Based on {{ summary().count }} {{ summary().count === 1 ? 'review' : 'reviews' }}
        </p>
      </div>
      <dl class="flex flex-col gap-2">
        @for (row of summary().breakdown; track row.star) {
          <div class="flex items-center gap-3 text-sm">
            <dt class="w-12 shrink-0 text-muted">{{ row.star }} {{ row.star === 1 ? 'star' : 'stars' }}</dt>
            <dd class="flex flex-1 items-center gap-3">
              <span class="h-2 flex-1 overflow-hidden rounded-full bg-subtle">
                <span class="block h-full rounded-full bg-rating" [style.width.%]="row.percentage"></span>
              </span>
              <span class="w-4 text-right tabular-nums text-muted">{{ row.count }}</span>
            </dd>
          </div>
        }
      </dl>
    </div>
  `,
})
export class RatingSummary {
  product = input.required<Product>();
  summary = computed(() => summarizeReviews(this.product().reviews));
}
