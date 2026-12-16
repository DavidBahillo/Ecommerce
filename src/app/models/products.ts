import { UserReview } from './user-review';

export const CATEGORIES = ['hardware', 'peripherals', 'apparel', 'collectibles'] as const;
export type Category = (typeof CATEGORIES)[number];

export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  inStock: boolean;
  category: Category;
  reviews: UserReview[];
  /** Original price when the product is on sale. */
  compareAtPrice?: number;
  isNew?: boolean;
};

/** Collections shown in the shop next to the categories. */
export const COLLECTIONS = ['new', 'sale'] as const;
export type Collection = (typeof COLLECTIONS)[number];

export const SHOP_SECTIONS: { slug: string; label: string; intro: string }[] = [
  { slug: 'all', label: 'All gear', intro: 'Everything in the shop, from desk upgrades to shelf trophies.' },
  { slug: 'new', label: 'New arrivals', intro: 'The latest drops, fresh off the delivery truck.' },
  { slug: 'sale', label: 'On sale', intro: 'Marked-down gear while stock lasts.' },
  { slug: 'hardware', label: 'Hardware', intro: 'Screens, cases, chairs and cabinets that anchor your setup.' },
  { slug: 'peripherals', label: 'Peripherals', intro: 'Controllers, keyboards, mice and audio for sharper play.' },
  { slug: 'apparel', label: 'Apparel', intro: 'Comfortable layers for long sessions and launch nights.' },
  { slug: 'collectibles', label: 'Collectibles', intro: 'Statues, prints, dice and lights for the shelf and the table.' },
];

export const isOnSale = (product: Product) =>
  product.compareAtPrice !== undefined && product.compareAtPrice > product.price;

export const discountPercent = (product: Product) =>
  isOnSale(product) ? Math.round((1 - product.price / product.compareAtPrice!) * 100) : 0;

/** Products for a shop section slug: 'all', a collection or a category. */
export function productsForSection(products: readonly Product[], slug: string): Product[] {
  switch (slug) {
    case 'all':
      return [...products];
    case 'new':
      return products.filter((p) => p.isNew);
    case 'sale':
      return products.filter(isOnSale);
    default:
      return products.filter((p) => p.category === slug);
  }
}

/** Case-insensitive search over name, description and category; every word must match. */
export function searchProducts(products: readonly Product[], query: string): Product[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return products.filter((p) => {
    const haystack = `${p.name} ${p.description} ${p.category}`.toLowerCase();
    return words.every((word) => haystack.includes(word));
  });
}

export type RatingBreakdown = { star: number; count: number; percentage: number };

export type ReviewSummary = {
  /** Average rating rounded to one decimal, 0 when there are no reviews. */
  average: number;
  count: number;
  breakdown: RatingBreakdown[];
};

/**
 * Single source of truth for a product's rating. Every view (card, detail, summary)
 * derives its numbers from the reviews through this function, so they always agree.
 */
export function summarizeReviews(reviews: readonly Pick<UserReview, 'rating'>[]): ReviewSummary {
  const count = reviews.length;
  const total = reviews.reduce((acc, review) => acc + review.rating, 0);
  const average = count === 0 ? 0 : Math.round((total / count) * 10) / 10;
  const breakdown = [5, 4, 3, 2, 1].map((star) => {
    const starCount = reviews.filter((review) => review.rating === star).length;
    return {
      star,
      count: starCount,
      percentage: count === 0 ? 0 : Math.round((starCount / count) * 100),
    };
  });
  return { average, count, breakdown };
}
