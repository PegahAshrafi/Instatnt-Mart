import React, { useMemo } from "react";
import { getReviewsByProductId } from "@/data/mockReview";
import { calculateRatingStats } from "@/utils/calculateRatingStats";
import RatingSummary from "./RatingSummary";
import ReviewCard from "./ReviewCard";

interface ProductReviewsProps {
  productId: string | number;
}

const ProductReviews: React.FC<ProductReviewsProps> = ({ productId }) => {
  // دریافت نظرات اختصاصی همین محصول
  const productReviews = useMemo(() => {
    return getReviewsByProductId(productId);
  }, [productId]);

  // محاسبه خودکار میانگین، درصدها و تعداد ستاره‌ها
  const stats = useMemo(() => {
    return calculateRatingStats(productReviews);
  }, [productReviews]);

  return (
    <section className="mt-10 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <h3 className="mb-6 text-xl font-bold text-gray-900">Customer Reviews</h3>

      {/* بخش خلاصه آمار و نوارهای پیشرفت */}
      <RatingSummary stats={stats} />

      {/* لیست نظرات */}
      <div className="mt-6 flex flex-col">
        {productReviews.length > 0 ? (
          productReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))
        ) : (
          <p className="py-6 text-center text-sm text-gray-500">
            هنوز نظری برای این محصول ثبت نشده است.
          </p>
        )}
      </div>
    </section>
  );
};

export default ProductReviews;
