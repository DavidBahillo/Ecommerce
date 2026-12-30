import { Component, computed, inject, input } from '@angular/core';
import { openAuthDialog } from '../../../components/auth-dialog/open-auth-dialog';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { ViewPanel } from '../../../directives/view-panel';
import { EcommerceStore } from '../../../ecommerce-store';
import { Product } from '../../../models/products';
import { RatingSummary } from '../rating-summary/rating-summary';
import { ViewReviewItem } from '../view-review-item/view-review-item';
import { WriteReview } from '../write-review/write-review';

@Component({
  selector: 'app-view-reviews',
  imports: [ViewPanel, RatingSummary, ViewReviewItem, MatButton, MatIcon, WriteReview],
  template: `
    <section id="reviews" appViewPanel class="scroll-mt-20 px-6 sm:px-10 lg:px-12" aria-labelledby="reviews-title">
      <div class="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 id="reviews-title" class="text-2xl font-bold">Customer reviews</h2>
        @if (!store.writeReview()) {
          <button matButton="outlined" (click)="startReview()">
            <mat-icon>rate_review</mat-icon>
            Write a review
          </button>
        }
      </div>

      @if (store.writeReview()) {
        <app-write-review class="mb-8 block" />
      }

      <div class="grid gap-8 md:grid-cols-[240px_1fr] md:gap-12">
        <app-rating-summary [product]="product()" />
        <div>
          @for (review of sortedReviews(); track review.id) {
            <app-view-review-item [review]="review" />
          } @empty {
            <p class="text-muted">No reviews yet. Be the first to share how it plays.</p>
          }
        </div>
      </div>
    </section>
  `,
})
export class ViewReviews {
  product = input.required<Product>();
  store = inject(EcommerceStore);
  private matDialog = inject(MatDialog);

  sortedReviews = computed(() =>
    [...this.product().reviews].sort(
      (a, b) => new Date(b.reviewDate).getTime() - new Date(a.reviewDate).getTime(),
    ),
  );

  async startReview() {
    if (!this.store.user()) {
      openAuthDialog(this.matDialog, { reason: 'review' });
      return;
    }
    this.store.showWriteReview();
  }
}
