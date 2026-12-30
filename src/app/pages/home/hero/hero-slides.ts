/** Endings for "Gear for every …" and the product shown with each one. */
export const HERO_SLIDES: readonly { word: string; productId: number }[] = [
  { word: 'side quest', productId: 22 }, // Prism Polyhedral Dice Hoard
  { word: 'boss fight', productId: 7 }, // Nova Pro Wireless Controller
  { word: 'high score', productId: 6 }, // Pixel Hall Bartop Arcade
  { word: 'raid night', productId: 10 }, // Echo 7.1 Wired Gaming Headset
];

export const HERO_PRODUCT_IDS: ReadonlySet<number> = new Set(HERO_SLIDES.map((s) => s.productId));
