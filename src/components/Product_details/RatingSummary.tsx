import type { RatingStats } from "@/utils/calculateRatingStats";

type RatingSummaryProps = {
  stats: RatingStats;
};

const RatingSummary = ({ stats }: RatingSummaryProps) => {
  return (
    <div className="grid grid-cols-1 gap-6 border-b border-gray-200 pb-6 sm:grid-cols-[220px_1fr]">
      <div className="flex flex-col items-center justify-center">
        <span className="text-4xl font-bold">
          {stats.averageRating.toFixed(1)}
        </span>

        <div
          className="text-amber-500"
          aria-label={`${stats.averageRating} out of 5 stars`}
        >
          {"★".repeat(Math.round(stats.averageRating))}
          <span className="text-gray-300">
            {"★".repeat(5 - Math.round(stats.averageRating))}
          </span>
        </div>

        <span className="text-sm text-gray-500">
          {stats.totalReviews} reviews
        </span>
      </div>

      <div className="space-y-2">
        {stats.breakdown.map(({ star, count, percentage }) => (
          <div key={star} className="flex items-center gap-3 text-sm">
            <span className="w-8 shrink-0 text-gray-600">{star} ★</span>

            <div
              className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200"
              role="progressbar"
              aria-label={`${star} star reviews`}
              aria-valuenow={percentage}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full bg-amber-500"
                style={{ width: `${percentage}%` }}
              />
            </div>

            <span className="w-6 text-right text-gray-600">{count}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RatingSummary;
