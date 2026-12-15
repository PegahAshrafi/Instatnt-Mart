import React, { useState } from "react";
import { Star, ThumbsUp } from "lucide-react";
import type { Review } from "@/types/review";

interface ReviewCardProps {
  review: Review;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  // برای اینکه کاربر بتونه روی دکمه Helpful کلیک کنه و عدد بالا بره
  const [likes, setLikes] = useState(review.helpfulCount);
  const [hasLiked, setHasLiked] = useState(false);

  const handleHelpfulClick = () => {
    if (!hasLiked) {
      setLikes((prev) => prev + 1);
      setHasLiked(true);
    } else {
      setLikes((prev) => prev - 1);
      setHasLiked(false);
    }
  };

  return (
    <div className="flex flex-col gap-3 py-5 border-b border-gray-100 last:border-none">
      {/* ردیف بالا: آواتار، نام و ستاره‌ها */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* دایره آواتار با حروف اول نام */}
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 font-semibold text-sm">
            {review.avatarInitials}
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900">
              {review.author}
            </h4>
            <span className="text-xs text-gray-400">{review.date}</span>
          </div>
        </div>

        {/* ۵ ستاره */}
        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={15}
              className={
                star <= review.rating
                  ? "fill-amber-400 text-amber-400"
                  : "text-gray-200"
              }
            />
          ))}
        </div>
      </div>

      {/* متن نظر */}
      <p className="text-sm text-gray-600 leading-relaxed">{review.comment}</p>

      {/* ردیف پایین: دکمه لایک / مفید بود */}
      <div className="flex items-center justify-end">
        <button
          onClick={handleHelpfulClick}
          className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-md transition-colors ${
            hasLiked
              ? "text-emerald-600 bg-emerald-50"
              : "text-gray-400 hover:text-gray-600 hover:bg-gray-50"
          }`}
        >
          <ThumbsUp size={13} className={hasLiked ? "fill-emerald-600" : ""} />
          <span>Helpful ({likes})</span>
        </button>
      </div>
    </div>
  );
};

export default ReviewCard;
