import { Component, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-back-button',
  imports: [MatButton, RouterLink, MatIcon],
  template: `
    <a matButton="text" [routerLink]="navigateTo()" class="-ms-3">
      <mat-icon>arrow_back</mat-icon>
      <ng-content />
    </a>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class BackButton {
  navigateTo = input('/products/all');
}
