import { Routes } from '@angular/router';
import { SHOP_SECTIONS } from './models/products';

const SHOP_SLUGS = new Set(SHOP_SECTIONS.map((s) => s.slug));

export const routes: Routes = [
  { path: '', pathMatch: 'full', loadComponent: () => import('./pages/home/home') },
  {
    path: 'products/:category',
    // Unknown categories fall through to the 404 page.
    canMatch: [(_route: unknown, segments: { path: string }[]) => SHOP_SLUGS.has(segments[1]?.path)],
    loadComponent: () => import('./pages/products-grid/products-grid'),
  },
  { path: 'products', redirectTo: 'products/all', pathMatch: 'full' },
  { path: 'product/:productId', loadComponent: () => import('./pages/view-product-detail/view-product-detail') },
  { path: 'search', loadComponent: () => import('./pages/search/search') },
  { path: 'wishlist', loadComponent: () => import('./pages/my-wishlist/my-wishlist') },
  { path: 'cart', loadComponent: () => import('./pages/view-cart/view-cart') },
  { path: 'checkout', loadComponent: () => import('./pages/checkout/checkout') },
  { path: 'order-success', loadComponent: () => import('./pages/order-success/order-success') },
  { path: 'account/orders', loadComponent: () => import('./pages/account/orders') },
  { path: 'account/orders/:orderId', loadComponent: () => import('./pages/account/order-detail') },
  { path: 'help', loadComponent: () => import('./pages/help/help') },
  { path: 'about', loadComponent: () => import('./pages/about/about') },
  { path: 'contact', loadComponent: () => import('./pages/contact/contact') },
  { path: 'legal', redirectTo: 'legal/privacy', pathMatch: 'full' },
  { path: 'legal/:page', loadComponent: () => import('./pages/legal/legal') },
  { path: '**', loadComponent: () => import('./pages/not-found/not-found') },
];
