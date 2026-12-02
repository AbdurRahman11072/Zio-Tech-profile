import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogService } from "@/services/blog.service";
import {
  BlogDetailHeader,
  BlogDetailContent,
  BlogAuthorBio,
  BlogRelatedPosts,
} from "@/components/sections/blog-detail";
import { BlogsNewsletterOrbitSection } from "@/components/sections/blogs/blogs-newsletter-orbit-section";
import { SectionContainer } from "@/components/ui/section-container";
import { ClientTestimonialsSection } from "@/components/sections/home/client-testimonials-section";
import ContactCtaSection from "@/components/sections/home/contact-cta-section";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = true;

export async function generateStaticParams() {
  const blogs = await blogService.getBlogsWithFallback();
  return blogs.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await blogService.getBlogBySlugWithFallback(slug);

  if (!post) {
    return {
      title: "Article Not Found",
    };
  }

  const metaTitle = post.metaTitle || post.title;
  const metaDescription =
    post.metaDescription ||
    post.excerpt ||
    `Read ${post.title} on ZIO TECH LIMITED.`;

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: post.focusKeyword
      ? [post.focusKeyword, ...(post.secondaryKeywords || [])]
      : undefined,
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      images: [
        {
          url: post.image,
          width: 1200,
          height: 675,
          alt: post.alt || post.title,
        },
      ],
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const [post, allBlogs] = await Promise.all([
    blogService.getBlogBySlugWithFallback(slug),
    blogService.getBlogsWithFallback(),
  ]);

  if (!post) {
    notFound();
  }

  return (
    <div className="relative min-h-screen w-full bg-background text-primary-text flex flex-col justify-between overflow-hidden">
      <BlogDetailHeader post={post} />
      <BlogDetailContent post={post} />
      <BlogAuthorBio author={post.author} />
      <BlogRelatedPosts currentSlug={post.slug} posts={allBlogs} />
      <BlogsNewsletterOrbitSection />
      <ClientTestimonialsSection />
      <SectionContainer>
        <ContactCtaSection />
      </SectionContainer>
    </div>
  );
}
