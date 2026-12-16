import { RenderMode, ServerRoute } from '@angular/ssr';
import { PRODUCTS } from './data/products.data';
import { SHOP_SECTIONS } from './models/products';

// Used only if SSR is enabled in angular.json (the GitHub Pages build is client-side only).
export const serverRoutes: ServerRoute[] = [
  ...['', 'help', 'about', 'contact', 'legal/privacy', 'legal/terms', 'legal/cookies'].map(
    (path): ServerRoute => ({ path, renderMode: RenderMode.Prerender }),
  ),
  {
    path: 'products/:category',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return SHOP_SECTIONS.map((section) => ({ category: section.slug }));
    },
  },
  {
    path: 'product/:productId',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return PRODUCTS.map((product) => ({ productId: String(product.id) }));
    },
  },
  {
    path: '**',
    renderMode: RenderMode.Server,
  },
];
