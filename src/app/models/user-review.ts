export type UserReview = {
  id: number;
  productId: number;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  /** ISO date (YYYY-MM-DD or full ISO string), safe to persist as JSON. */
  reviewDate: string;
};
