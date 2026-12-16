import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatDialog, MatDialogClose, MatDialogRef } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { EcommerceStore } from '../../ecommerce-store';
import { Avatar } from '../../components/avatar/avatar';
import { openAuthDialog } from '../../components/auth-dialog/open-auth-dialog';
import { CATEGORY_LINKS, COLLECTION_LINKS, INFO_LINKS } from '../navigation';

/** Side drawer with the full site navigation, for small screens. */
@Component({
  selector: 'app-mobile-nav',
  imports: [RouterLink, RouterLinkActive, MatIcon, MatIconButton, MatButton, MatDialogClose, Avatar],
  template: `
    <nav class="flex h-full flex-col" aria-label="Site">
      <div class="flex h-16 shrink-0 items-center justify-between border-b border-bezel px-4">
        <img src="logo.svg" alt="Side Quest Supply" class="h-9 w-auto" width="257" height="64" />
        <button matIconButton mat-dialog-close aria-label="Close menu">
          <mat-icon>close</mat-icon>
        </button>
      </div>

      <div class="flex-1 overflow-y-auto px-2 py-4">
        @for (group of groups; track group.title) {
          <h2 class="mb-1 mt-5 px-3 font-sans text-xs font-semibold text-muted first:mt-0">{{ group.title }}</h2>
          <ul>
            @for (item of group.links; track item.link) {
              <li>
                <a
                  [routerLink]="item.link"
                  routerLinkActive="!bg-panel-raised !text-ink"
                  mat-dialog-close
                  class="state-layer flex h-11 items-center gap-3 rounded px-3 font-semibold text-muted hover:text-ink"
                >
                  <mat-icon class="text-cyan" aria-hidden="true">{{ item.icon }}</mat-icon>
                  {{ item.label }}
                </a>
              </li>
            }
          </ul>
        }
      </div>

      <div class="shrink-0 border-t border-bezel p-4">
        @if (store.user(); as user) {
          <div class="flex items-center gap-3">
            <app-avatar [name]="user.name" [size]="40" />
            <div class="min-w-0 flex-1">
              <p class="truncate font-semibold">{{ user.name }}</p>
              <a routerLink="/account/orders" mat-dialog-close class="text-sm text-cyan hover:underline">Your orders</a>
            </div>
            <button matIconButton aria-label="Sign out" (click)="signOut()">
              <mat-icon>logout</mat-icon>
            </button>
          </div>
        } @else {
          <button matButton="filled" class="!h-11 w-full" (click)="signIn()">
            <mat-icon>person_outline</mat-icon>
            Sign in or create account
          </button>
        }
      </div>
    </nav>
  `,
  styles: `
    :host {
      display: block;
      height: 100%;
    }
  `,
})
export class MobileNav {
  store = inject(EcommerceStore);
  private dialog = inject(MatDialog);
  private dialogRef = inject(MatDialogRef);

  readonly groups = [
    { title: 'Shop', links: COLLECTION_LINKS },
    { title: 'Categories', links: CATEGORY_LINKS },
    { title: 'Help and info', links: INFO_LINKS },
  ];

  signIn() {
    this.dialogRef.close();
    openAuthDialog(this.dialog);
  }

  signOut() {
    this.dialogRef.close();
    this.store.signOut();
  }
}
