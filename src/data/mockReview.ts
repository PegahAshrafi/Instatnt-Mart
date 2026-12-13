import type{ Review } from "../types/review";

export const MockReview: Review[] = [
    {
    id: "rev-1",
    productId: 1, // یا مطابق با id محصول مورد نظرت
    author: "Ananya S.",
    avatarInitials: "AS",
    date: "10 Dec 2026",
    rating: 4,
    comment: "Pretty good! Not the absolute best I've had, but definitely worth the price.",
    helpfulCount: 19,
  },
  {
    id: "rev-2",
    productId: 1,
    author: "Karan P.",
    avatarInitials: "KP",
    date: "6 Dec 2026",
    rating: 5,
    comment: "Exceeded my expectations. The taste and freshness were top-notch. Five stars!",
    helpfulCount: 13,
  },
  {
    id: "rev-3",
    productId: 1,
    author: "Ananya S.",
    avatarInitials: "AS",
    date: "29 Nov 2026",
    rating: 4,
    comment: "Great product, my family loved it. The organic quality really shows in the taste.",
    helpfulCount: 17,
  },
  {
    id: "rev-4",
    productId: 1,
    author: "Ananya S.",
    avatarInitials: "AS",
    date: "22 Nov 2026",
    rating: 5,
    comment: "Absolutely love this product! Fresh and great quality. Will definitely order again.",
    helpfulCount: 6,
  },
  {
    id: "rev-5",
    productId: 1,
    author: "Arjun R.",
    avatarInitials: "AR",
    date: "8 Nov 2026",
    rating: 4,
    comment: "Great product, my family loved it. The organic quality really shows in the taste.",
    helpfulCount: 8,
  },
];