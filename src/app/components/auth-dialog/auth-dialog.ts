import { Component, computed, inject, signal } from '@angular/core';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogClose, MatDialogRef } from '@angular/material/dialog';
import { MatError, MatFormField, MatLabel, MatPrefix, MatSuffix } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { EcommerceStore } from '../../ecommerce-store';
import { DEMO_USER } from '../../models/user';
import type { AuthDialogData, AuthMode } from './open-auth-dialog';


function passwordsMatch(group: AbstractControl): ValidationErrors | null {
  const { password, confirmPassword } = group.value as { password: string; confirmPassword: string };
  return password === confirmPassword ? null : { mismatch: true };
}

/** One dialog for both signing in and creating an account. */
@Component({
  selector: 'app-auth-dialog',
  imports: [
    ReactiveFormsModule,
    MatButton,
    MatIconButton,
    MatIcon,
    MatFormField,
    MatLabel,
    MatError,
    MatInput,
    MatPrefix,
    MatSuffix,
    MatDialogClose,
  ],
  template: `
    <div class="relative flex w-[min(100vw-2rem,440px)] flex-col p-6 sm:p-8">

      <img src="logo-mark.svg" alt="" width="44" height="44" class="h-11 w-11" />
      <h2 id="auth-title" class="mt-4 text-2xl font-bold">{{ title() }}</h2>
      <p class="mt-1 text-sm text-muted">{{ intro() }}</p>

      <div role="tablist" aria-label="Account" class="mt-6 grid grid-cols-2 rounded border border-line bg-page p-1">
        @for (tab of tabs; track tab.mode) {
          <button
            type="button"
            role="tab"
            [id]="'auth-tab-' + tab.mode"
            [attr.aria-selected]="mode() === tab.mode"
            aria-controls="auth-panel"
            [tabIndex]="mode() === tab.mode ? 0 : -1"
            class="state-layer h-9 rounded-sm text-sm font-semibold"
            [class]="mode() === tab.mode ? 'bg-surface text-ink shadow-sm' : 'text-muted hover:text-ink'"
            (click)="mode.set(tab.mode)"
            (keydown.arrowRight)="switchTab()"
            (keydown.arrowLeft)="switchTab()"
          >
            {{ tab.label }}
          </button>
        }
      </div>

      <div id="auth-panel" role="tabpanel" [attr.aria-labelledby]="'auth-tab-' + mode()" class="mt-6">
        @if (mode() === 'sign-in') {
          <form class="flex flex-col gap-3" [formGroup]="signInForm" (ngSubmit)="signIn()" novalidate>
            <mat-form-field>
              <mat-label>Email</mat-label>
              <mat-icon matPrefix>mail</mat-icon>
              <input matInput formControlName="email" type="email" autocomplete="email" />
              <mat-error>Enter a valid email address.</mat-error>
            </mat-form-field>
            <mat-form-field>
              <mat-label>Password</mat-label>
              <mat-icon matPrefix>lock</mat-icon>
              <input
                matInput
                formControlName="password"
                autocomplete="current-password"
                [type]="passwordVisible() ? 'text' : 'password'"
              />
              <button
                matSuffix
                matIconButton
                type="button"
                class="me-1"
                [attr.aria-label]="passwordVisible() ? 'Hide password' : 'Show password'"
                (click)="passwordVisible.set(!passwordVisible())"
              >
                <mat-icon>{{ passwordVisible() ? 'visibility_off' : 'visibility' }}</mat-icon>
              </button>
              <mat-error>Enter your password.</mat-error>
            </mat-form-field>
            <button type="submit" matButton="filled" class="mt-1 !h-11 w-full">Sign in</button>
          </form>

          <div class="my-5 flex items-center gap-3 text-xs text-muted" aria-hidden="true">
            <span class="h-px flex-1 bg-line"></span>
            or
            <span class="h-px flex-1 bg-line"></span>
          </div>
          <button type="button" matButton="outlined" class="!h-11 w-full" (click)="useDemoAccount()">
            <mat-icon>sports_esports</mat-icon>
            Continue with the demo account
          </button>
        } @else {
          <form class="flex flex-col gap-3" [formGroup]="signUpForm" (ngSubmit)="signUp()" novalidate>
            <mat-form-field>
              <mat-label>Name</mat-label>
              <mat-icon matPrefix>person</mat-icon>
              <input formControlName="name" matInput autocomplete="name" />
              <mat-error>Enter your name.</mat-error>
            </mat-form-field>
            <mat-form-field>
              <mat-label>Email</mat-label>
              <mat-icon matPrefix>mail</mat-icon>
              <input formControlName="email" matInput type="email" autocomplete="email" />
              <mat-error>Enter a valid email address.</mat-error>
            </mat-form-field>
            <mat-form-field>
              <mat-label>Password</mat-label>
              <mat-icon matPrefix>lock</mat-icon>
              <input formControlName="password" matInput type="password" autocomplete="new-password" />
              <mat-error>Use at least 6 characters.</mat-error>
            </mat-form-field>
            <mat-form-field>
              <mat-label>Confirm password</mat-label>
              <mat-icon matPrefix>lock</mat-icon>
              <input formControlName="confirmPassword" matInput type="password" autocomplete="new-password" />
            </mat-form-field>
            @if (signUpForm.hasError('mismatch') && signUpForm.controls.confirmPassword.touched) {
              <p class="-mt-2 text-sm text-danger" role="alert">Passwords do not match.</p>
            }
            <button type="submit" matButton="filled" class="mt-1 !h-11 w-full">Create account</button>
          </form>
        }
      </div>

      <p class="mt-5 text-center text-xs text-muted">Demo store: accounts are saved only in this browser.</p>

      <!-- Last in the DOM so the dialog focuses the first field, not Close. -->
      <button matIconButton class="!absolute right-2 top-2" mat-dialog-close aria-label="Close">
        <mat-icon>close</mat-icon>
      </button>
    </div>
  `,
})
export class AuthDialog {
  private fb = inject(NonNullableFormBuilder);
  private store = inject(EcommerceStore);
  private dialogRef = inject(MatDialogRef);
  private data = inject<AuthDialogData>(MAT_DIALOG_DATA, { optional: true });

  readonly tabs: { mode: AuthMode; label: string }[] = [
    { mode: 'sign-in', label: 'Sign in' },
    { mode: 'sign-up', label: 'Create account' },
  ];
  mode = signal<AuthMode>(this.data?.mode ?? 'sign-in');
  passwordVisible = signal(false);

  title = computed(() => (this.mode() === 'sign-in' ? 'Welcome back' : 'Create your account'));
  intro = computed(() => {
    if (this.data?.checkout) return 'Sign in or create an account to finish your order.';
    if (this.data?.reason === 'review') return 'Sign in or create an account to write a review.';
    if (this.data?.reason === 'orders') return 'Sign in to see your orders.';
    return this.mode() === 'sign-in'
      ? 'Sign in to check out, track orders and write reviews.'
      : 'Save your cart, check out faster and review your gear.';
  });

  signInForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  signUpForm = this.fb.group(
    {
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
    },
    { validators: passwordsMatch },
  );

  switchTab() {
    this.mode.set(this.mode() === 'sign-in' ? 'sign-up' : 'sign-in');
    queueMicrotask(() => document.getElementById('auth-tab-' + this.mode())?.focus());
  }

  useDemoAccount() {
    this.signInForm.setValue({ email: DEMO_USER.email, password: DEMO_USER.password });
    this.signIn();
  }

  signIn() {
    if (this.signInForm.invalid) {
      this.signInForm.markAllAsTouched();
      return;
    }
    const { email, password } = this.signInForm.getRawValue();
    this.store.signIn({ email, password, checkout: this.data?.checkout, dialogId: this.dialogRef.id });
  }

  signUp() {
    if (this.signUpForm.invalid) {
      this.signUpForm.markAllAsTouched();
      return;
    }
    const { name, email, password } = this.signUpForm.getRawValue();
    this.store.signUp({ name, email, password, checkout: this.data?.checkout, dialogId: this.dialogRef.id });
  }
}
