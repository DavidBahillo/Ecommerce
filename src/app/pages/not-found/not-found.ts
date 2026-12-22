import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { EcommerceStore } from '../../ecommerce-store';
import { SearchBox } from '../../layout/search-box/search-box';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, MatButton, SearchBox],
  template: `
    <div class="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <img src="logo-mark.svg" alt="" width="96" height="96" class="mb-8 opacity-90" />
      <p class="font-display text-7xl font-bold text-primary">404</p>
      <h1 class="mt-2 text-3xl font-bold">This page does not exist</h1>
      <p class="mt-3 text-muted">The link may be old or mistyped. Search the shop or head back to the home page.</p>
      <app-search-box class="mt-8 block w-full" inputId="not-found-search" />
      <div class="mt-6 flex flex-wrap justify-center gap-3">
        <a matButton="filled" routerLink="/">Go to home</a>
        <a matButton="outlined" routerLink="/products/all">Shop all gear</a>
      </div>
    </div>
  `,
})
export default class NotFound {
  constructor() {
    inject(EcommerceStore).setPageSeoTags('Page not found', 'This page does not exist.');
  }
}
