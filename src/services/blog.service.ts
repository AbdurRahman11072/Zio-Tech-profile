import { BlogPost } from "@/types/blogs.types";
import { BLOG_POSTS } from "@/data/blogs.data";

export interface BlogItem {
  id: string;
  title: string;
  slug: string;
  coverImage?: string;
  excerpt?: string;
  shortDescription?: string;
  content: string;
  author: string;
  createdAt: string;
  updatedAt: string;
}

export const stripHtml = (html?: string | null): string => {
  if (!html) return "";
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
};

export const blogService = {
  getAllBlogs: async (): Promise<BlogItem[]> => {
    return [];
  },

  getBlogById: async (): Promise<BlogItem | null> => {
    return null;
  },

  getBlogsWithFallback: async (): Promise<BlogPost[]> => {
    return BLOG_POSTS;
  },

  getBlogBySlugWithFallback: async (slug: string): Promise<BlogPost | null> => {
    const decodedSlug = decodeURIComponent(slug).toLowerCase().trim();
    const local = BLOG_POSTS.find(
      (b) => b.slug.toLowerCase().trim() === decodedSlug || b.slug === slug
    );
    return local || null;
  },
};
