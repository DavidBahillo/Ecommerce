import { Component, inject } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { MatBadge } from '@angular/material/badge';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatDivider } from '@angular/material/divider';
import { MatDialog } from '@angular/material/dialog';
import { EcommerceStore } from '../../ecommerce-store';
import { Avatar } from '../../components/avatar/avatar';
import { openAuthDialog } from '../../components/auth-dialog/open-auth-dialog';

@Component({
  selector: 'app-header-actions',
  imports: [MatIcon, MatIconButton, RouterLink, MatBadge, MatMenu, MatMenuItem, MatMenuTrigger, MatDivider, Avatar],
  template: `
    <div class="flex items-center gap-0.5 sm:gap-1">
      @if (store.user(); as user) {
        <button
          type="button"
          class="account-trigger state-layer"
          [matMenuTriggerFor]="userMenu"
          [attr.aria-label]="'Account menu for ' + user.name"
        >
          <app-avatar [name]="user.name" [size]="30" />
          <span class="hidden max-w-[8rem] truncate xl:inline">{{ firstName(user.name) }}</span>
          <mat-icon class="small !hidden text-muted sm:!block" aria-hidden="true">expand_more</mat-icon>
        </button>
        <mat-menu #userMenu="matMenu" xPosition="before" class="account-menu">
          <div class="flex items-center gap-3 px-4 py-3">
            <app-avatar [name]="user.name" [size]="40" />
            <div class="min-w-0">
              <p class="truncate font-semibold">{{ user.name }}</p>
              <p class="truncate text-sm text-muted">{{ user.email }}</p>
            </div>
          </div>
          <mat-divider />
          <a mat-menu-item routerLink="/account/orders">
            <mat-icon>receipt_long</mat-icon>
            Your orders
          </a>
          <a mat-menu-item routerLink="/wishlist">
            <mat-icon>favorite_border</mat-icon>
            Wishlist
          </a>
          <a mat-menu-item routerLink="/help">
            <mat-icon>help_outline</mat-icon>
            Help center
          </a>
          <mat-divider />
          <button mat-menu-item (click)="store.signOut()">
            <mat-icon>logout</mat-icon>
            Sign out
          </button>
        </mat-menu>
      } @else {
        <button type="button" class="account-trigger state-layer" (click)="openAuth()" aria-label="Sign in or create an account">
          <mat-icon aria-hidden="true">person_outline</mat-icon>
          <span class="hidden sm:inline">Sign in</span>
        </button>
      }

      <a
        matIconButton
        routerLink="/wishlist"
        [attr.aria-label]="'Wishlist, ' + store.wishlistCount() + ' items'"
        [matBadge]="store.wishlistCount()"
        [matBadgeHidden]="store.wishlistCount() === 0"
        matBadgeSize="small"
      >
        <mat-icon>favorite_border</mat-icon>
      </a>
      <a
        matIconButton
        routerLink="/cart"
        [attr.aria-label]="'Cart, ' + store.cartCount() + ' items'"
        [matBadge]="store.cartCount()"
        [matBadgeHidden]="store.cartCount() === 0"
        matBadgeSize="small"
      >
        <mat-icon>shopping_cart</mat-icon>
      </a>
    </div>
  `,
  styles: `
    .account-trigger {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      height: 40px;
      padding: 0 0.5rem;
      border-radius: 4px; /* same shape as the icon buttons next to it */
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--color-ink);
    }
    .account-trigger[aria-expanded='true'] {
      background: var(--color-panel-raised);
    }
    @media (min-width: 640px) {
      .account-trigger {
        padding: 0 0.75rem 0 0.375rem;
      }
    }
  `,
})
export class HeaderActions {
  store = inject(EcommerceStore);
  private matDialog = inject(MatDialog);

  firstName(name: string) {
    return name.split(' ')[0];
  }

  openAuth() {
    openAuthDialog(this.matDialog);
  }
}
