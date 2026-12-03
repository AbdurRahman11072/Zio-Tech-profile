"use client";

import React from "react";
import { motion } from "framer-motion";
import { BLOG_AUTHORS } from "@/data/blogs.data";
import { AuthorCard } from "./author-card";
import { SectionContainer } from "@/components/ui/section-container";

export function BlogsAuthorsSection() {
  return (
    <SectionContainer
      showTopBorder={true}
      showBottomBorder={true}
      crossMarkers={true}
      noPadding={true}
      containerClassName="bg-background"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-20 md:py-28 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
        >
          <span className="text-[#0369A1] dark:text-[#06B6D4] font-mono text-sm uppercase tracking-[0.14em] mb-3 inline-block">
            [ Authors ]
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-display font-bold text-foreground tracking-tight">
            Engineers Behind{" "}
            <span className="font-serif italic font-normal text-[#0587CA] dark:text-[#5EC2F0]">
              The Insights
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {BLOG_AUTHORS.map((author, idx) => (
            <AuthorCard key={author.id} author={author} index={idx} />
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}

export default BlogsAuthorsSection;
