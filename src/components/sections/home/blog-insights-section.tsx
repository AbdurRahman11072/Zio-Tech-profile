"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { DEFAULT_BLOGS } from "@/data/blog.data";
import { BlogCard } from "./blog/blog-card";

export function BlogInsightsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="w-full">
      {/* Header & Typography */}
      <motion.div
        id="blog"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto"
      >
        <span className="text-[#0369A1] dark:text-[#06B6D4] font-mono text-sm sm:text-base uppercase tracking-[0.14em] mb-3 block">
          [ Engineering Blog ]
        </span>
        <h2 className="text-3xl md:text-4xl lg:text-[42px] font-display text-foreground text-center tracking-tight">
          <span className="font-bold">Insights on Cloud, Security </span>
          <span className="font-serif italic font-normal text-[#0587CA] dark:text-[#5EC2F0]">
            &amp; Modern Web.
          </span>
        </h2>
      </motion.div>

      {/* Blog Cards Grid */}
      <div
        onMouseLeave={() => setHoveredIndex(null)}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 w-full"
      >
        {DEFAULT_BLOGS.map((card, idx) => {
          const isActive =
            hoveredIndex !== null ? hoveredIndex === idx : idx === 0;

          return (
            <BlogCard
              key={card.id}
              card={card}
              index={idx}
              isActive={isActive}
              onHover={() => setHoveredIndex(idx)}
            />
          );
        })}
      </div>
    </div>
  );
}
