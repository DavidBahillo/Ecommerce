import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { EnvironmentProviders, PLATFORM_ID, inject, provideEnvironmentInitializer } from '@angular/core';
import { Router, Scroll } from '@angular/router';

/**
 * Scroll handling for router navigations (use with `withInMemoryScrolling({ scrollPositionRestoration: 'disabled' })`):
 * - a link with a fragment (`/help#account`) scrolls smoothly to that element, also when it is
 *   already on the page, and honours the target's `scroll-margin-top` so the sticky header does not cover it;
 * - back/forward restores the previous position, and any other navigation starts at the top, instantly.
 */
export function provideRouterScrolling(): EnvironmentProviders {
  return provideEnvironmentInitializer(() => {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    const document = inject(DOCUMENT);
    const window = document.defaultView!;
    window.history.scrollRestoration = 'manual';

    inject(Router).events.subscribe((event) => {
      if (!(event instanceof Scroll)) return;
      if (event.position) {
        window.scrollTo({ left: event.position[0], top: event.position[1], behavior: 'instant' });
        return;
      }
      const target = event.anchor ? document.getElementById(event.anchor) : null;
      if (!target) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        return;
      }
      scrollToElement(window, target);
    });
  });
}

/** Smoothly scrolls an element into view (instantly for reduced motion) and moves focus to it. */
export function scrollToElement(window: Window, target: HTMLElement): void {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' });
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
}
