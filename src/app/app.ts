import { Component, DOCUMENT, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';
import { scrollToElement } from './router-scrolling';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  template: `
    <a
      href="#main"
      (click)="skipToMain($event)"
      class="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-primary focus:px-3 focus:py-2 focus:text-white"
      >Skip to content</a
    >
    <app-header />
    <main id="main" tabindex="-1" class="min-h-[70dvh] scroll-mt-16 outline-none">
      <router-outlet />
    </main>
    <app-footer />
  `,
})
export class App {
  private readonly document = inject(DOCUMENT);

  /** `href="#main"` alone would resolve against <base href> and navigate home; scroll to the content instead. */
  skipToMain(event: Event): void {
    event.preventDefault();
    const main = this.document.getElementById('main');
    if (main) scrollToElement(this.document.defaultView!, main);
  }
}
