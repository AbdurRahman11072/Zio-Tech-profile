export interface CasestudyStat {
  name: string;
  count: string;
  label?: string;
  value?: string;
}

export interface CasestudyPhotoSection {
  photoUrl: string;
  description?: string;
  title?: string;
}

export interface CasestudyItem {
  id: string;
  title: string;
  slug: string;
  shortDescription?: string;
  fullDescription?: string;
  photoUrl?: string;
  images?: unknown;
  categoryId?: string;
  category?: unknown;
  tag?: string;
  bgColor?: string;
  projectLink?: string;
  stats?: CasestudyStat[];
  metrics?: CasestudyStat[];
  challenge?: string;
  challengePhoto?: string;
  challengePhotoDescription?: string;
  challengePhotos?: CasestudyPhotoSection[];
  solution?: string;
  solutionPhoto?: string;
  solutionPhotoDescription?: string;
  solutionPhotos?: CasestudyPhotoSection[];
  technologies?: string;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export const casestudyService = {
  getAllCasestudies: async (): Promise<CasestudyItem[]> => [],
  getCasestudyById: async (): Promise<CasestudyItem | null> => null,
  getCasestudyBySlug: async (): Promise<CasestudyItem | null> => null,
};
