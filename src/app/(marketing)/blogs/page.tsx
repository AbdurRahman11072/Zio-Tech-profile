import React from "react";
import type { Metadata } from "next";
import {
  BlogsHeroSection,
  BlogsAuthorsSection,
  BlogsNewsletterOrbitSection,
  BlogsBrandCtaSection,
} from "@/components/sections/blogs";
import { FaqSection } from "@/components/sections/home/faq-section";
import { SectionContainer } from "@/components/ui/section-container";
import { blogService } from "@/services/blog.service";

export const metadata: Metadata = {
  title: "Engineering Blog — Insights on Cloud, Security & Modern Web",
  description:
    "Explore technical articles on SaaS cybersecurity, Zero-Trust architecture, local payment gateways, and carrier-grade cloud engineering from ZIO TECH LIMITED.",
};

export default async function BlogsPage() {
  const blogs = await blogService.getBlogsWithFallback();

  return (
    <div className="relative min-h-screen w-full bg-background text-primary-text flex flex-col justify-between overflow-hidden">
      <BlogsHeroSection initialBlogs={blogs} />
      <BlogsAuthorsSection />
      <BlogsNewsletterOrbitSection />

      <SectionContainer extendTopBorder={false} showTopBorder={false}>
        <FaqSection limit={6} showViewAll={true} />
      </SectionContainer>

      <SectionContainer extendTopBorder={false} showTopBorder={true}>
        <BlogsBrandCtaSection />
      </SectionContainer>
    </div>
  );
}
