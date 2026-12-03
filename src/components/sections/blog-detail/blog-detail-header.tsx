"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { BlogPost } from "@/types/blogs.types";

interface BlogDetailHeaderProps {
  post: BlogPost;
}

export function BlogDetailHeader({ post }: BlogDetailHeaderProps) {
  return (
    <section className="relative w-full pt-32 lg:pt-40 overflow-hidden">
      <div className="absolute top-0 inset-x-0 w-full h-[560px] pointer-events-none z-0 overflow-hidden select-none">
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[820px] h-[360px] bg-[#06B6D4]/12 dark:bg-[#06B6D4]/15 rounded-full blur-[140px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#EAF2FA]/60 via-[#F7FAFC]/80 to-[#F7FAFC] dark:from-[#081322]/40 dark:via-[#060D17]/80 dark:to-[#060D17]" />
      </div>

      <div className="absolute inset-x-0 top-0 bottom-0 max-w-7xl mx-auto pointer-events-none z-10">
        <div className="absolute left-0 top-[560px] bottom-0 w-px bg-[#103A5E]/[0.11] dark:bg-[#5EC2F0]/[0.14]" />
        <div className="absolute right-0 top-[560px] bottom-0 w-px bg-[#103A5E]/[0.11] dark:bg-[#5EC2F0]/[0.14]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 pb-16 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-2 text-xs sm:text-sm text-[#64748B] dark:text-slate-400 mb-6"
        >
          <Link href="/" className="hover:text-foreground dark:hover:text-white transition-colors font-medium">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-600" />
          <Link
            href="/blogs"
            className="hover:text-foreground dark:hover:text-white transition-colors font-medium"
          >
            Blog
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-600" />
          <span className="text-[#0369A1] dark:text-[#06B6D4] font-medium">{post.category}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-foreground tracking-tight leading-[1.15] text-center max-w-4xl mx-auto mb-8 sm:mb-10"
        >
          {post.title}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 py-4 px-6 max-w-4xl mx-auto mb-10"
        >
          <div className="flex flex-col items-center text-center">
            <span className="text-xs font-mono text-[#64748B] dark:text-slate-400 uppercase tracking-wider mb-1">
              Author
            </span>
            <div className="flex items-center gap-2.5">
              <div className="relative w-8 h-8 rounded-full overflow-hidden border border-[#103A5E]/20 dark:border-[#5EC2F0]/30 bg-[#EEF4F9] dark:bg-[#132338] shrink-0">
                <Image
                  src={post.author.image}
                  alt={post.author.name}
                  fill
                  className="object-cover object-top"
                />
              </div>
              <span className="text-base sm:text-lg font-medium text-foreground">
                {post.author.name}
              </span>
            </div>
          </div>

          <div className="hidden sm:block w-px h-8 bg-[#103A5E]/15 dark:bg-[#5EC2F0]/18" />

          <div className="flex flex-col items-center text-center">
            <span className="text-xs font-mono text-[#64748B] dark:text-slate-400 uppercase tracking-wider mb-1">
              Published
            </span>
            <span className="text-base sm:text-lg font-medium text-foreground">
              {post.publishedAt}
            </span>
          </div>

          <div className="hidden sm:block w-px h-8 bg-[#103A5E]/15 dark:bg-[#5EC2F0]/18" />

          <div className="flex flex-col items-center text-center">
            <span className="text-xs font-mono text-[#64748B] dark:text-slate-400 uppercase tracking-wider mb-1">
              Reading Time
            </span>
            <span className="text-base sm:text-lg font-medium text-[#0F766E] dark:text-[#4DC9A0]">
              {post.readingTime}
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="relative w-full aspect-[16/9] rounded-2xl sm:rounded-[28px] overflow-hidden border border-[#103A5E]/15 dark:border-[#5EC2F0]/20 shadow-[0_18px_50px_rgba(16,58,94,0.14)] dark:shadow-[0_20px_60px_rgba(3,9,18,0.8)] bg-white dark:bg-[#0C1A29]"
        >
          <Image
            src={post.image}
            alt={post.alt || post.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover object-center"
          />
        </motion.div>
      </div>
    </section>
  );
}

export default BlogDetailHeader;
