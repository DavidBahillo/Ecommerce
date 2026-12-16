import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { EcommerceStore } from '../../../ecommerce-store';
import { OptionItem } from '../../../models/option-item';

@Component({
  selector: 'app-write-review',
  imports: [ReactiveFormsModule, MatFormField, MatLabel, MatError, MatInput, MatSelect, MatOption, MatButton],
  template: `
    <form
      [formGroup]="reviewForm"
      (ngSubmit)="saveReview()"
      class="flex flex-col gap-4 rounded border border-bezel bg-night p-4 sm:p-6"
      aria-labelledby="write-review-title"
    >
      <h3 id="write-review-title" class="text-xl font-bold">Write a review</h3>
      <div class="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_220px]">
        <mat-form-field>
          <mat-label>Title</mat-label>
          <input formControlName="title" matInput placeholder="Sum it up in a few words" />
          <mat-error>Add a title of at least 3 characters.</mat-error>
        </mat-form-field>
        <mat-form-field>
          <mat-label>Rating</mat-label>
          <mat-select formControlName="rating">
            @for (option of ratingOptions; track option.value) {
              <mat-option [value]="option.value">{{ option.label }}</mat-option>
            }
          </mat-select>
        </mat-form-field>
      </div>
      <mat-form-field>
        <mat-label>Review</mat-label>
        <textarea
          matInput
          rows="4"
          formControlName="comment"
          placeholder="What did you like, and what could be better?"
        ></textarea>
        <mat-error>Write at least 10 characters.</mat-error>
      </mat-form-field>
      <div class="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button type="button" matButton="outlined" (click)="cancel()">Cancel</button>
        <button type="submit" matButton="filled">Post review</button>
      </div>
    </form>
  `,
})
export class WriteReview {
  private fb = inject(NonNullableFormBuilder);
  private store = inject(EcommerceStore);

  readonly ratingOptions: OptionItem[] = [
    { label: '5 stars, excellent', value: 5 },
    { label: '4 stars, good', value: 4 },
    { label: '3 stars, average', value: 3 },
    { label: '2 stars, poor', value: 2 },
    { label: '1 star, terrible', value: 1 },
  ];

  reviewForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    comment: ['', [Validators.required, Validators.minLength(10)]],
    rating: [5, [Validators.required]],
  });

  saveReview() {
    if (this.reviewForm.invalid) {
      this.reviewForm.markAllAsTouched();
      return;
    }
    if (this.store.addReviewToSelectedProduct(this.reviewForm.getRawValue())) {
      this.reviewForm.reset();
    }
  }

  cancel() {
    this.reviewForm.reset();
    this.store.hideWriteReview();
  }
}
