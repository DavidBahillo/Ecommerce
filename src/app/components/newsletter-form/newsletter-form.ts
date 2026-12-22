import { Component, inject, input, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { Toaster } from '../../services/toaster';

/** Newsletter sign-up. Demo only: the address is validated but not sent anywhere. */
@Component({
  selector: 'app-newsletter-form',
  imports: [MatButton],
  template: `
    @if (subscribed()) {
      <p class="text-sm font-semibold text-success" role="status">You're on the list. New drops will land in your inbox.</p>
    } @else {
      <form class="flex flex-col gap-2" (submit)="subscribe($event, email.value)" novalidate>
        <label [attr.for]="id()" class="text-sm font-semibold text-ink">{{ label() }}</label>
        <div class="flex gap-2">
          <input
            #email
            [id]="id()"
            type="email"
            autocomplete="email"
            placeholder="you@example.com"
            class="h-10 min-w-0 flex-1 rounded border bg-surface px-3 text-ink placeholder:text-muted focus:border-focus focus:outline-none"
            [class.border-danger]="error()"
            [class.border-line-strong]="!error()"
            [attr.aria-invalid]="error()"
            [attr.aria-describedby]="error() ? id() + '-error' : null"
          />
          <button matButton="filled" type="submit">Subscribe</button>
        </div>
        @if (error()) {
          <p [id]="id() + '-error'" class="text-sm text-danger">Enter a valid email address.</p>
        }
      </form>
    }
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class NewsletterForm {
  id = input('newsletter-email');
  label = input('Get new drops and restocks by email');
  private toaster = inject(Toaster);
  subscribed = signal(false);
  error = signal(false);

  subscribe(event: Event, value: string) {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
    this.error.set(!valid);
    if (!valid) return;
    this.subscribed.set(true);
    this.toaster.success('Subscribed');
  }
}
