import { Component, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { UserReview } from '../../../models/user-review';
import { StarRating } from '../../../components/star-rating/star-rating';
import { Avatar } from '../../../components/avatar/avatar';

@Component({
  selector: 'app-view-review-item',
  imports: [StarRating, DatePipe, Avatar],
  template: `
    <article class="flex gap-4 border-b border-bezel py-5 last:border-b-0">
      <app-avatar [name]="review().userName" />
      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-baseline justify-between gap-x-3">
          <span class="font-semibold capitalize">{{ review().userName }}</span>
          <time class="text-sm text-muted" [attr.datetime]="review().reviewDate">
            {{ review().reviewDate | date: 'MMM d, y' }}
          </time>
        </div>
        <app-star-rating class="mt-1" [rating]="review().rating" />
        <h3 class="mt-2 font-sans text-base font-semibold">{{ review().title }}</h3>
        <p class="mt-1 max-w-prose text-muted">{{ review().comment }}</p>
      </div>
    </article>
  `,
})
export class ViewReviewItem {
  review = input.required<UserReview>();
}
