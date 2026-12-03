"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BlogPost } from "@/types/blogs.types";
import { SectionContainer } from "@/components/ui/section-container";

interface BlogRelatedPostsProps {
  currentSlug: string;
  posts: BlogPost[];
}

export function BlogRelatedPosts({
  currentSlug,
  posts,
}: BlogRelatedPostsProps) {
  const related = posts.filter((p) => p.slug !== currentSlug).slice(0, 3);
  if (related.length === 0) return null;

  return (
    <SectionContainer
      showTopBorder={true}
      showBottomBorder={true}
      crossMarkers={true}
      noPadding={true}
      containerClassName="bg-background"
    >
      <div className="w-full px-5 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="flex flex-col justify-center mb-10 text-center">
          <span className="text-[#0369A1] dark:text-[#06B6D4] font-mono text-sm uppercase tracking-[0.14em] mb-3">
            [ Keep Reading ]
          </span>
          <h2 className="font-display font-bold text-foreground text-3xl md:text-4xl tracking-tight">
            More Engineering Insights
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {related.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group flex flex-col"
            >
              <Link href={`/blogs/${post.slug}`} className="block w-full">
                <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-[#103A5E]/14 dark:border-[#5EC2F0]/18 bg-white dark:bg-[#0C1A29] group-hover:border-[#0587CA]/50 dark:group-hover:border-[#06B6D4]/50 transition-all duration-300">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="pt-4">
                  <span className="text-xs font-mono text-[#0F766E] dark:text-[#4DC9A0] font-semibold">
                    {post.category} · {post.readingTime}
                  </span>
                  <h3 className="text-base sm:text-lg font-display font-bold text-foreground group-hover:text-[#0587CA] dark:group-hover:text-[#5EC2F0] transition-colors line-clamp-2 mt-1">
                    {post.title}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-1.5 text-base font-semibold text-[#0369A1] dark:text-[#06B6D4] hover:text-[#0F766E] dark:hover:text-[#4DC9A0] transition-colors group"
          >
            <span>View All Articles</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </SectionContainer>
  );
}

export default BlogRelatedPosts;
