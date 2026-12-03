"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { BlogPost } from "@/types/blogs.types";
import { BlogsSearchBar } from "./blogs-search-bar";
import { BlogGridCard } from "./blog-grid-card";
import { BlogsPagination } from "./blogs-pagination";
import { SectionContainer } from "@/components/ui/section-container";

interface BlogsHeroSectionProps {
  initialBlogs: BlogPost[];
}

const ITEMS_PER_PAGE = 6;

export function BlogsHeroSection({ initialBlogs }: BlogsHeroSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredBlogs = useMemo(() => {
    if (!searchQuery.trim()) return initialBlogs;
    const query = searchQuery.toLowerCase().trim();
    return initialBlogs.filter(
      (blog) =>
        blog.title.toLowerCase().includes(query) ||
        blog.badgeTag.toLowerCase().includes(query) ||
        blog.category.toLowerCase().includes(query) ||
        blog.excerpt.toLowerCase().includes(query) ||
        blog.author.name.toLowerCase().includes(query) ||
        blog.tags?.some((t) => t.toLowerCase().includes(query))
    );
  }, [initialBlogs, searchQuery]);

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };

  const totalPages = Math.ceil(filteredBlogs.length / ITEMS_PER_PAGE) || 1;
  const paginatedBlogs = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredBlogs.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredBlogs, currentPage]);

  return (
    <div className="relative w-full">
      <div className="relative w-full pt-32 lg:pt-40 pb-14 sm:pb-18 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[820px] h-[360px] bg-[#06B6D4]/12 dark:bg-[#06B6D4]/16 rounded-full blur-[140px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#EAF2FA]/60 via-[#F7FAFC]/80 to-[#F7FAFC] dark:from-[#081322]/40 dark:via-[#060D17]/80 dark:to-[#060D17]" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          <span className="text-[#0369A1] dark:text-[#06B6D4] font-mono text-xs sm:text-sm uppercase tracking-[0.14em] mb-3 inline-block">
            [ ZIO TECH Engineering Blog ]
          </span>
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-3xl mx-auto mb-8 sm:mb-10"
          >
            <h1 className="text-4xl md:text-5xl lg:text-[58px] text-foreground font-display font-bold tracking-tight leading-[1.14]">
              Insights on Cloud, Security{" "}
              <span className="font-serif italic font-normal text-[#0587CA] dark:text-[#5EC2F0]">
                &amp; Modern Web
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <BlogsSearchBar value={searchQuery} onChange={handleSearchChange} />
          </motion.div>
        </div>
      </div>

      <SectionContainer
        showTopBorder={false}
        showBottomBorder={false}
        crossMarkers={false}
        noPadding={true}
      >
        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 pb-20 md:pb-28">
          {paginatedBlogs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8 mb-12">
              {paginatedBlogs.map((post, idx) => (
                <BlogGridCard key={post.id} post={post} index={idx} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-4 bg-white dark:bg-[#0C1A29] border border-[#103A5E]/14 dark:border-[#5EC2F0]/16 rounded-2xl mb-12">
              <p className="text-[#475569] dark:text-slate-300 text-base mb-3">
                No articles found matching &quot;{searchQuery}&quot;
              </p>
              <button
                type="button"
                onClick={() => handleSearchChange("")}
                className="text-[#0369A1] dark:text-[#06B6D4] text-sm font-semibold hover:underline cursor-pointer"
              >
                Clear search query
              </button>
            </div>
          )}

          <BlogsPagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </SectionContainer>
    </div>
  );
}

export default BlogsHeroSection;
