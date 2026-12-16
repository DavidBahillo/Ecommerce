import { CATEGORIES, SHOP_SECTIONS } from '../models/products';

export type NavLink = { label: string; link: string; icon: string };

const ICONS: Record<string, string> = {
  all: 'grid_view',
  new: 'fiber_new',
  sale: 'sell',
  hardware: 'desktop_windows',
  peripherals: 'sports_esports',
  apparel: 'checkroom',
  collectibles: 'casino',
};

const toLink = (slug: string): NavLink => ({
  label: SHOP_SECTIONS.find((s) => s.slug === slug)!.label,
  link: `/products/${slug}`,
  icon: ICONS[slug],
});

/** Navigation shared by the desktop header, the Shop menu and the mobile drawer. */
export const COLLECTION_LINKS: NavLink[] = ['all', 'new', 'sale'].map(toLink);
export const CATEGORY_LINKS: NavLink[] = CATEGORIES.map(toLink);
export const INFO_LINKS: NavLink[] = [
  { label: 'Help center', link: '/help', icon: 'help_outline' },
  { label: 'About us', link: '/about', icon: 'storefront' },
  { label: 'Contact us', link: '/contact', icon: 'mail_outline' },
];

/** Product used as the picture for each category in the Shop menu. */
export const CATEGORY_IMAGE_PRODUCT: Record<string, number> = {
  hardware: 2,
  peripherals: 8,
  apparel: 15,
  collectibles: 22,
};
