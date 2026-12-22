import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatError, MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { EcommerceStore } from '../../ecommerce-store';
import { Toaster } from '../../services/toaster';
import { SUPPORT_EMAIL, SUPPORT_HOURS } from '../../models/policies';

@Component({
  selector: 'app-contact',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatButton,
    MatFormField,
    MatLabel,
    MatError,
    MatHint,
    MatInput,
    MatSelect,
    MatOption,
    MatIcon,
  ],
  template: `
    <div class="mx-auto grid max-w-[1200px] gap-12 px-4 py-10 lg:grid-cols-[1fr_380px]">
      <div>
        <h1 class="text-4xl font-bold sm:text-5xl">Contact us</h1>
        <p class="mt-3 max-w-xl text-muted">
          Questions about an order, a product or a return? Send us a message and we will reply by email.
        </p>

        @if (sent()) {
          <div class="mt-8 rounded border border-green-200 bg-success-soft p-6" role="status">
            <h2 class="flex items-center gap-2 text-2xl font-bold">
              <mat-icon class="text-success" aria-hidden="true">check_circle</mat-icon>
              Message sent
            </h2>
            <p class="mt-2 text-muted">Thanks, {{ sentName() }}. We usually reply within one business day.</p>
            <button matButton="outlined" class="mt-5" (click)="sent.set(false)">Send another message</button>
          </div>
        } @else {
          <form [formGroup]="form" (ngSubmit)="send()" class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2" novalidate>
            <mat-form-field>
              <mat-label>Name</mat-label>
              <input matInput formControlName="name" autocomplete="name" />
              <mat-error>Enter your name.</mat-error>
            </mat-form-field>
            <mat-form-field>
              <mat-label>Email</mat-label>
              <input matInput formControlName="email" type="email" autocomplete="email" />
              <mat-error>Enter a valid email address.</mat-error>
            </mat-form-field>
            <mat-form-field>
              <mat-label>Topic</mat-label>
              <mat-select formControlName="topic">
                @for (topic of topics; track topic) {
                  <mat-option [value]="topic">{{ topic }}</mat-option>
                }
              </mat-select>
            </mat-form-field>
            <mat-form-field>
              <mat-label>Order number (optional)</mat-label>
              <input matInput formControlName="orderId" placeholder="SQS-…" />
            </mat-form-field>
            <mat-form-field class="sm:col-span-2">
              <mat-label>Message</mat-label>
              <textarea matInput rows="6" formControlName="message"></textarea>
              <mat-hint>At least 20 characters.</mat-hint>
              <mat-error>Write at least 20 characters so we can help.</mat-error>
            </mat-form-field>
            <div class="sm:col-span-2">
              <button matButton="filled" type="submit" class="!h-12 !px-6">Send message</button>
            </div>
          </form>
        }
      </div>

      <aside class="flex flex-col gap-4 self-start">
        <div class="rounded border border-line bg-surface p-6">
          <h2 class="text-xl font-bold">Other ways to reach us</h2>
          <dl class="mt-4 flex flex-col gap-4">
            <div>
              <dt class="text-sm text-muted">Email</dt>
              <dd class="font-semibold">{{ supportEmail }}</dd>
            </div>
            <div>
              <dt class="text-sm text-muted">Hours</dt>
              <dd class="font-semibold">{{ supportHours }}</dd>
            </div>
            <div>
              <dt class="text-sm text-muted">Warehouse</dt>
              <dd class="font-semibold">Portland, Oregon (no in-person pickup)</dd>
            </div>
          </dl>
        </div>
        <div class="rounded border border-line bg-surface p-6">
          <h2 class="text-xl font-bold">Quick answers</h2>
          <ul class="mt-3 flex flex-col gap-2">
            <li><a routerLink="/help" fragment="shipping" class="text-link hover:underline">Shipping costs and times</a></li>
            <li><a routerLink="/help" fragment="returns" class="text-link hover:underline">Returns and refunds</a></li>
            <li><a routerLink="/account/orders" class="text-link hover:underline">Your orders</a></li>
          </ul>
        </div>
      </aside>
    </div>
  `,
})
export default class Contact {
  private fb = inject(NonNullableFormBuilder);
  private toaster = inject(Toaster);
  store = inject(EcommerceStore);

  readonly supportEmail = SUPPORT_EMAIL;
  readonly supportHours = SUPPORT_HOURS;
  readonly topics = ['Order question', 'Shipping', 'Returns and warranty', 'Product question', 'Something else'];

  sent = signal(false);
  sentName = signal('');

  form = this.fb.group({
    name: [this.store.user()?.name ?? '', Validators.required],
    email: [this.store.user()?.email ?? '', [Validators.required, Validators.email]],
    topic: [this.topics[0]],
    orderId: [this.store.lastOrder()?.id ?? ''],
    message: ['', [Validators.required, Validators.minLength(20)]],
  });

  constructor() {
    this.store.setPageSeoTags('Contact us', 'Get help with an order, a product or a return.');
  }

  send() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // Demo: the message is validated but not sent anywhere.
    this.sentName.set(this.form.controls.name.value.split(' ')[0]);
    this.sent.set(true);
    this.form.controls.message.reset();
    this.toaster.success('Message sent');
  }
}
