import { PRODUCTS } from '../data/products.data';
import { calculateTotals, CartItem, FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from './cart';
import { CATEGORIES, discountPercent, isOnSale, productsForSection, searchProducts, summarizeReviews } from './products';

describe('summarizeReviews', () => {
  it('returns zeros for no reviews', () => {
    const summary = summarizeReviews([]);
    expect(summary.average).toBe(0);
    expect(summary.count).toBe(0);
    expect(summary.breakdown.every((row) => row.count === 0)).toBeTrue();
  });

  it('averages to one decimal and counts each star', () => {
    const summary = summarizeReviews([{ rating: 5 }, { rating: 4 }, { rating: 5 }]);
    expect(summary.average).toBe(4.7);
    expect(summary.count).toBe(3);
    expect(summary.breakdown.find((row) => row.star === 5)?.count).toBe(2);
    expect(summary.breakdown.find((row) => row.star === 4)?.count).toBe(1);
  });
});

describe('catalog data', () => {
  it('has unique product ids and unique review ids', () => {
    const ids = PRODUCTS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    const reviewIds = PRODUCTS.flatMap((p) => p.reviews.map((r) => r.id));
    expect(new Set(reviewIds).size).toBe(reviewIds.length);
  });

  it('gives every product at least three reviews that point back to it', () => {
    for (const product of PRODUCTS) {
      expect(product.reviews.length).withContext(product.name).toBeGreaterThanOrEqual(3);
      for (const review of product.reviews) {
        expect(review.productId).withContext(product.name).toBe(product.id);
        expect(review.rating).toBeGreaterThanOrEqual(1);
        expect(review.rating).toBeLessThanOrEqual(5);
        expect(new Date(review.reviewDate).getTime()).not.toBeNaN();
      }
    }
  });

  it('uses only known categories, with six products each', () => {
    for (const category of CATEGORIES) {
      expect(PRODUCTS.filter((p) => p.category === category).length).withContext(category).toBe(6);
    }
  });
});

describe('calculateTotals', () => {
  const product = PRODUCTS[0];
  const item = (price: number, quantity: number): CartItem => ({ product: { ...product, price }, quantity });

  it('is all zeros for an empty cart', () => {
    expect(calculateTotals([])).toEqual({ subtotal: 0, shipping: 0, tax: 0, total: 0 });
  });

  it('charges shipping below the free-shipping threshold', () => {
    const totals = calculateTotals([item(10, 2)]);
    expect(totals.subtotal).toBe(20);
    expect(totals.shipping).toBe(SHIPPING_FEE);
    expect(totals.tax).toBe(1.6);
    expect(totals.total).toBe(26.59);
  });

  it('ships free from the threshold up and rounds to cents', () => {
    const totals = calculateTotals([item(64.99, 1), item(69, 2)]);
    expect(totals.subtotal).toBe(202.99);
    expect(totals.subtotal).toBeGreaterThanOrEqual(FREE_SHIPPING_THRESHOLD);
    expect(totals.shipping).toBe(0);
    expect(totals.tax).toBe(16.24);
    expect(totals.total).toBe(219.23);
  });
});

describe('shop sections and search', () => {
  it('lists every product exactly once across the categories', () => {
    const total = CATEGORIES.reduce((acc, c) => acc + productsForSection(PRODUCTS, c).length, 0);
    expect(total).toBe(PRODUCTS.length);
    expect(productsForSection(PRODUCTS, 'all').length).toBe(PRODUCTS.length);
  });

  it('only marks a product as on sale when the original price is higher', () => {
    const sale = productsForSection(PRODUCTS, 'sale');
    expect(sale.length).toBeGreaterThan(0);
    for (const p of sale) {
      expect(p.compareAtPrice!).toBeGreaterThan(p.price);
      expect(discountPercent(p)).toBeGreaterThan(0);
    }
    expect(PRODUCTS.filter((p) => !isOnSale(p)).every((p) => discountPercent(p) === 0)).toBeTrue();
  });

  it('has new arrivals', () => {
    expect(productsForSection(PRODUCTS, 'new').every((p) => p.isNew)).toBeTrue();
    expect(productsForSection(PRODUCTS, 'new').length).toBeGreaterThan(0);
  });

  it('matches every word, ignoring case', () => {
    expect(searchProducts(PRODUCTS, '')).toEqual([]);
    const results = searchProducts(PRODUCTS, 'MECHANICAL keyboard');
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((p) => /mechanical/i.test(p.name + p.description))).toBeTrue();
    expect(searchProducts(PRODUCTS, 'keyboard zzzz')).toEqual([]);
  });
});
