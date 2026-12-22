import { Component, input } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { ViewPanel } from '../../../directives/view-panel';
import type { ShippingFormGroup } from '../checkout';

@Component({
  selector: 'app-shipping-form',
  imports: [ReactiveFormsModule, ViewPanel, MatIcon, MatFormField, MatLabel, MatError, MatInput],
  template: `
    <section appViewPanel aria-labelledby="shipping-title">
      <h2 id="shipping-title" class="mb-5 flex items-center gap-2 text-2xl font-bold">
        <mat-icon class="text-muted" aria-hidden="true">local_shipping</mat-icon>
        Shipping address
      </h2>
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2" [formGroup]="form()">
        <mat-form-field>
          <mat-label>First name</mat-label>
          <input matInput formControlName="firstName" autocomplete="given-name" />
          <mat-error>Enter your first name.</mat-error>
        </mat-form-field>
        <mat-form-field>
          <mat-label>Last name</mat-label>
          <input matInput formControlName="lastName" autocomplete="family-name" />
          <mat-error>Enter your last name.</mat-error>
        </mat-form-field>
        <mat-form-field class="sm:col-span-2">
          <mat-label>Street address</mat-label>
          <input matInput formControlName="address" autocomplete="street-address" />
          <mat-error>Enter your street address.</mat-error>
        </mat-form-field>
        <mat-form-field>
          <mat-label>City</mat-label>
          <input matInput formControlName="city" autocomplete="address-level2" />
          <mat-error>Enter your city.</mat-error>
        </mat-form-field>
        <mat-form-field>
          <mat-label>State</mat-label>
          <input matInput formControlName="state" autocomplete="address-level1" />
          <mat-error>Enter your state.</mat-error>
        </mat-form-field>
        <mat-form-field>
          <mat-label>ZIP code</mat-label>
          <input matInput formControlName="zipCode" autocomplete="postal-code" inputmode="numeric" />
          <mat-error>Enter a 5-digit ZIP code.</mat-error>
        </mat-form-field>
      </div>
    </section>
  `,
})
export class ShippingForm {
  form = input.required<ShippingFormGroup>();
}
