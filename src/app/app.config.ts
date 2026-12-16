import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  inject,
  provideZonelessChangeDetection,
} from '@angular/core';
import { IMAGE_LOADER, ImageLoaderConfig } from '@angular/common';
import { Router, provideRouter, withComponentInputBinding, withInMemoryScrolling, withViewTransitions } from '@angular/router';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { provideHotToastConfig } from '@ngxpert/hot-toast';

import { routes } from './app.routes';
import { provideRouterScrolling } from './router-scrolling';

/** Product photos are square Unsplash crops: request the width the browser needs. */
function squareImageLoader({ src, width }: ImageLoaderConfig): string {
  if (!width || !src.startsWith('https://images.unsplash.com/')) return src;
  const url = new URL(src);
  url.searchParams.set('w', String(width));
  url.searchParams.set('h', String(width));
  return url.toString();
}

/** True when only the #fragment changes: the page stays, so a cross-fade would only delay the smooth scroll. */
function isSamePageNavigation(router: Router): boolean {
  const navigation = router.currentNavigation();
  const previous = navigation?.previousNavigation?.finalUrl;
  if (!navigation || !previous) return false;
  const withoutFragment = (url: string) => url.split('#')[0];
  return withoutFragment(router.serializeUrl(navigation.extractedUrl)) === withoutFragment(router.serializeUrl(previous));
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withViewTransitions({
        onViewTransitionCreated: ({ transition }) => {
          // A new navigation interrupts the running transition; that is expected, not an error.
          const ignore = () => undefined;
          transition.ready.catch(ignore);
          transition.finished.catch(ignore);
          transition.updateCallbackDone.catch(ignore);
          if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || isSamePageNavigation(inject(Router))) {
            transition.skipTransition();
          }
        },
      }),
      // Scrolling (smooth to #fragments, instant to the top otherwise) is done by provideRouterScrolling.
      withInMemoryScrolling({ scrollPositionRestoration: 'disabled' }),
    ),
    provideRouterScrolling(),
    provideHotToastConfig({ style: { marginTop: '72px' }, stacking: 'depth', duration: 3000 }),
    {
      provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
      useValue: { appearance: 'outline', subscriptSizing: 'dynamic' },
    },
    { provide: IMAGE_LOADER, useValue: squareImageLoader },
    provideClientHydration(withEventReplay()),
  ],
};
