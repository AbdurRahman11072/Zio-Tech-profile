export interface ReviewClient {
  id: string;
  name: string;
  email: string;
  picture?: string;
  role?: string;
  initials?: string;
}

export interface Review {
  id: string;
  clientId: string;
  client?: ReviewClient;
  thumbUrl?: string;
  videoUrl?: string;
  reviewText: string;
  rating: number;
  satisfactionRate?: string;
  stats?: { value: string; label: string }[];
  createdAt: string;
  updatedAt: string;
}

export const reviewService = {
  getAllReviews: async (): Promise<Review[]> => {
    return [];
  },

  getReviewById: async (): Promise<Review | null> => {
    return null;
  },
};
