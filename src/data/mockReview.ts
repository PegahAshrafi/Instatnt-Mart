// data/mockReviews.ts
import type { Review } from "@/types/review";

const AUTHORS = [
  { name: "Ananya S.", initials: "AS" },
  { name: "Karan P.", initials: "KP" },
  { name: "Arjun R.", initials: "AR" },
  { name: "Priya M.", initials: "PM" },
  { name: "Rohit V.", initials: "RV" },
  { name: "Sneha K.", initials: "SK" },
  { name: "Vikram D.", initials: "VD" },
  { name: "Neha T.", initials: "NT" },
];

const COMMENTS = [
  "Pretty good! Not the absolute best I've had, but definitely worth the price.",
  "Exceeded my expectations. The taste and freshness were top-notch. Five stars!",
  "Great product, my family loved it. The organic quality really shows in the taste.",
  "Absolutely love this product! Fresh and great quality. Will definitely order again.",
  "Packaging was neat, delivered on time. Value for money is great.",
  "Good overall, texture and flavor are well balanced. Highly recommended.",
];

const DATES = [
  "10 Dec 2026",
  "6 Dec 2026",
  "29 Nov 2026",
  "22 Nov 2026",
  "15 Nov 2026",
  "8 Nov 2026",
];

// تابعی که کد اسکی حروف UUID را جمع می‌زند تا یک عدد پایه برای آن محصول بسازد
const getHashFromString = (str: string): number => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash + str.charCodeAt(i) * (i + 1)) % 10000;
  }
  return hash;
};

// تابع تولید ۶ نظر یکتا مخصوص به هر محصول (با هر مدل آیدی یا UUID)
export const getReviewsByProductId = (productId: string | number): Review[] => {
  if (!productId) return [];

  const baseSeed = getHashFromString(String(productId));
  const reviews: Review[] = [];

  for (let i = 0; i < 6; i++) {
    const authorIndex = (baseSeed + i * 3) % AUTHORS.length;
    const commentIndex = (baseSeed + i * 2) % COMMENTS.length;
    const dateIndex = i % DATES.length;

    // توزیع امتیازها (ترکیبی طبیعی از ۴ و ۵ و گاهی ۳)
    const ratingScores = [5, 4, 5, 4, 5, 3];
    const rating = ratingScores[(baseSeed + i) % ratingScores.length];
    const helpfulCount = ((baseSeed + i * 7) % 18) + 3;

    reviews.push({
      id: `rev-${productId}-${i + 1}`,
      productId: String(productId),
      author: AUTHORS[authorIndex].name,
      avatarInitials: AUTHORS[authorIndex].initials,
      date: DATES[dateIndex],
      rating,
      comment: COMMENTS[commentIndex],
      helpfulCount,
    });
  }

  return reviews;
};
