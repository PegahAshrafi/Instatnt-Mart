import type { Review } from "../types/review";

export interface RatingStats {
  averageRating: number;
  totalReviews: number;
  breakdown: {
    star: number;
    count: number;
    percentage: number;
  }[];
}

export const calculateRatingStats = (reviews: Review[]): RatingStats => {
  const totalReviews = reviews.length;
  const stars = [5, 4, 3, 2, 1];

  const counts: Record<number, number> = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
  };

  let totalScore = 0;

  for (const review of reviews) {
    // rating را برای شمارش به عدد صحیح بین ۱ تا ۵ محدود می‌کنیم.
    const star = Math.min(5, Math.max(1, Math.round(review.rating)));
    counts[star] += 1;
    totalScore += review.rating;
  }

  return {
    averageRating: totalReviews
      ? Number((totalScore / totalReviews).toFixed(1))
      : 0,
    totalReviews,
    breakdown: stars.map((star) => ({
      star,
      count: counts[star],
      percentage: totalReviews
        ? Math.round((counts[star] / totalReviews) * 100)
        : 0,
    })),
  };
};
