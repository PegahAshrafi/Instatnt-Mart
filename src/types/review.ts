export interface Review {
  id: string;
  productId: string | number;
  author: string;
  avatarInitials: string;
  date: string;
  rating: number; 
  comment: string;
  helpfulCount: number;
}
