import { computed, inject } from '@angular/core';
import { openAuthDialog } from './components/auth-dialog/open-auth-dialog';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import {
  patchState,
  signalMethod,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { withLocalStorage, withStorageSync } from '@angular-architects/ngrx-toolkit';

import { PRODUCTS } from './data/products.data';
import { CartItem, CartLine, calculateTotals } from './models/cart';
import { Order, ShippingAddress } from './models/order';
import { Product, productsForSection } from './models/products';
import { DEMO_USER, SignInParams, SignUpParams, User } from './models/user';
import { UserReview } from './models/user-review';
import { SeoManager } from './services/seo-manager';
import { Toaster } from './services/toaster';

export type EcommerceState = {
  category: string;
  wishlistIds: number[];
  cart: CartLine[];
  /** Reviews written in this browser; merged on top of the catalog's reviews. */
  userReviews: UserReview[];
  user: User | undefined;
  /** Orders placed in this browser, newest first. */
  orders: Order[];
  loading: boolean;
  selectedProductId: string | undefined;
  writeReview: boolean;
};

const initialState: EcommerceState = {
  category: 'all',
  wishlistIds: [],
  cart: [],
  userReviews: [],
  user: undefined,
  orders: [],
  loading: false,
  selectedProductId: undefined,
  writeReview: false,
};

export const EcommerceStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withStorageSync(
    {
      // Only references and user-generated data are persisted, never catalog copies,
      // so catalog updates always reach returning visitors.
      key: 'side-quest-supply-v2',
      select: ({ wishlistIds, cart, userReviews, user, orders }) => ({
        wishlistIds,
        cart,
        userReviews,
        user,
        orders,
      }),
    },
    withLocalStorage(),
  ),
  withComputed(({ userReviews }) => ({
    products: computed<Product[]>(() =>
      PRODUCTS.map((product) => {
        const extra = userReviews().filter((review) => review.productId === product.id);
        return extra.length ? { ...product, reviews: [...product.reviews, ...extra] } : product;
      }),
    ),
  })),
  withComputed(({ category, products, wishlistIds, cart, selectedProductId, orders, user }) => {
    const byId = computed(() => new Map(products().map((p) => [p.id, p])));
    const cartItems = computed<CartItem[]>(() =>
      cart()
        .map((line) => ({ product: byId().get(line.productId), quantity: line.quantity }))
        .filter((item): item is CartItem => !!item.product),
    );
    return {
      filteredProducts: computed(() => productsForSection(products(), category())),
      /** Orders that belong to the signed-in account. */
      userOrders: computed(() => orders().filter((o) => o.userEmail === user()?.email)),
      lastOrder: computed(() => orders()[0]),
      wishlistItems: computed(() =>
        wishlistIds()
          .map((id) => byId().get(id))
          .filter((p): p is Product => !!p),
      ),
      cartItems,
      totals: computed(() => calculateTotals(cartItems())),
      wishlistCount: computed(() => wishlistIds().length),
      cartCount: computed(() => cart().reduce((acc, line) => acc + line.quantity, 0)),
      selectedProduct: computed(() => byId().get(Number(selectedProductId()))),
    };
  }),
  withMethods(
    (
      store,
      toaster = inject(Toaster),
      matDialog = inject(MatDialog),
      router = inject(Router),
      seoManager = inject(SeoManager),
    ) => {
      const isInWishlist = (productId: number) => store.wishlistIds().includes(productId);

      const addToWishlist = (product: Product) => {
        if (isInWishlist(product.id)) return;
        patchState(store, { wishlistIds: [...store.wishlistIds(), product.id] });
        toaster.success('Added to wishlist');
      };

      const removeFromWishlist = (product: Product) => {
        patchState(store, { wishlistIds: store.wishlistIds().filter((id) => id !== product.id) });
        toaster.info('Removed from wishlist');
      };

      const removeFromCart = (product: Product) => {
        patchState(store, { cart: store.cart().filter((line) => line.productId !== product.id) });
        toaster.info('Removed from cart');
      };

      const startSession = (user: User, dialogId: string, checkout: boolean | undefined, message: string) => {
        patchState(store, { user });
        matDialog.getDialogById(dialogId)?.close();
        if (checkout) {
          router.navigate(['/checkout']);
        }
        toaster.success(message);
      };

      return {
        isInWishlist,
        setCategory: signalMethod((category: string) => patchState(store, { category })),
        setProductId: signalMethod((productId: string | undefined) =>
          patchState(store, { selectedProductId: productId, writeReview: false }),
        ),

        // ------------------------------------------------------------ wishlist
        addToWishlist,
        removeFromWishlist,
        toggleWishlist: (product: Product) =>
          isInWishlist(product.id) ? removeFromWishlist(product) : addToWishlist(product),
        clearWishlist: () => {
          patchState(store, { wishlistIds: [] });
          toaster.info('Wishlist cleared');
        },

        // ---------------------------------------------------------------- cart
        addToCart: (product: Product, quantity = 1) => {
          if (!product.inStock) {
            toaster.error(`${product.name} is out of stock`);
            return;
          }
          const exists = store.cart().some((line) => line.productId === product.id);
          patchState(store, {
            cart: exists
              ? store.cart().map((line) =>
                  line.productId === product.id
                    ? { ...line, quantity: line.quantity + quantity }
                    : line,
                )
              : [...store.cart(), { productId: product.id, quantity }],
          });
          toaster.success('Added to cart');
        },
        setItemQuantity: ({ productId, quantity }: { productId: number; quantity: number }) => {
          if (quantity < 1) {
            const item = store.cartItems().find((i) => i.product.id === productId);
            if (item) removeFromCart(item.product);
            return;
          }
          patchState(store, {
            cart: store
              .cart()
              .map((line) => (line.productId === productId ? { ...line, quantity } : line)),
          });
        },
        removeFromCart,
        addWishlistToCart: () => {
          const available = store.wishlistItems().filter((p) => p.inStock);
          if (!available.length) {
            toaster.info('Nothing in your wishlist is in stock right now');
            return;
          }
          const inCart = new Set(store.cart().map((line) => line.productId));
          const newLines = available
            .filter((p) => !inCart.has(p.id))
            .map((p) => ({ productId: p.id, quantity: 1 }));
          const movedIds = new Set(available.map((p) => p.id));
          patchState(store, {
            cart: [...store.cart(), ...newLines],
            wishlistIds: store.wishlistIds().filter((id) => !movedIds.has(id)),
          });
          toaster.success(
            available.length === 1 ? 'Added 1 item to cart' : `Added ${available.length} items to cart`,
          );
        },
        moveToWishlist: (product: Product) => {
          patchState(store, {
            cart: store.cart().filter((line) => line.productId !== product.id),
            wishlistIds: isInWishlist(product.id)
              ? store.wishlistIds()
              : [...store.wishlistIds(), product.id],
          });
          toaster.success('Moved to wishlist');
        },

        // ------------------------------------------------------------ checkout
        proceedToCheckout: async () => {
          if (!store.user()) {
            openAuthDialog(matDialog, { checkout: true });
            return;
          }
          router.navigate(['/checkout']);
        },
        placeOrder: async (shippingAddress: ShippingAddress) => {
          const user = store.user();
          if (!user) {
            toaster.error('Sign in to place your order');
            return;
          }
          if (!store.cartItems().length) {
            toaster.error('Your cart is empty');
            return;
          }
          patchState(store, { loading: true });
          const order: Order = {
            id: `SQS-${Date.now().toString(36).toUpperCase()}`,
            userId: user.id.toString(),
            userEmail: user.email,
            items: store.cartItems(),
            ...store.totals(),
            shippingAddress,
            placedAt: new Date().toISOString(),
            paymentStatus: 'success',
          };
          // Simulated payment round trip.
          await new Promise((resolve) => setTimeout(resolve, 1500));
          patchState(store, { loading: false, cart: [], orders: [order, ...store.orders()] });
          router.navigate(['/order-success']);
        },

        // ---------------------------------------------------------------- auth
        signIn: ({ email, checkout, dialogId }: SignInParams) => {
          const name =
            email === DEMO_USER.email ? DEMO_USER.name : email.split('@')[0].replace(/[._-]+/g, ' ');
          startSession({ id: 1, email, name }, dialogId, checkout, 'Signed in');
        },
        signUp: ({ name, email, checkout, dialogId }: SignUpParams) => {
          startSession({ id: 1, email, name: name.trim() }, dialogId, checkout, 'Account created');
        },
        signOut: () => {
          patchState(store, { user: undefined });
          toaster.info('Signed out');
          router.navigate(['/']);
        },

        // ------------------------------------------------------------- reviews
        showWriteReview: () => patchState(store, { writeReview: true }),
        hideWriteReview: () => patchState(store, { writeReview: false }),
        addReviewToSelectedProduct: (input: Pick<UserReview, 'title' | 'comment' | 'rating'>) => {
          const product = store.selectedProduct();
          const user = store.user();
          if (!product) {
            toaster.error('No product selected');
            return false;
          }
          if (!user) {
            toaster.error('Sign in to write a review');
            return false;
          }
          const nextId = Math.max(0, ...product.reviews.map((r) => r.id)) + 1;
          const review: UserReview = {
            id: nextId,
            productId: product.id,
            userName: user.name,
            rating: input.rating,
            title: input.title.trim(),
            comment: input.comment.trim(),
            reviewDate: new Date().toISOString(),
          };
          patchState(store, { userReviews: [...store.userReviews(), review], writeReview: false });
          toaster.success('Review posted');
          return true;
        },

        // ----------------------------------------------------------------- SEO
        setSelectedProductSeoTags: signalMethod<string | undefined>((productId) => {
          const product = store.products().find((p) => p.id.toString() === productId);
          if (!product) {
            seoManager.updateSeoData({ title: 'Product not found', description: 'This product does not exist.' });
            return;
          }
          seoManager.updateSeoData({
            title: product.name,
            description: product.description,
            image: product.imageUrl,
            type: 'product',
          });
        }),
        setPageSeoTags: (title: string, description: string) =>
          seoManager.updateSeoData({ title, description }),
      };
    },
  ),
);
