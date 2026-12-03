"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BlogCardItem } from "@/data/blog.data";
import PrimaryButton from "@/components/ui/primary-button";

interface BlogCardProps {
  card: BlogCardItem;
  index: number;
  isActive: boolean;
  onHover: () => void;
}

export function BlogCard({ card, index, onHover }: BlogCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const isPrimary = index === 0 || isHovered;

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => {
        setIsHovered(true);
        onHover?.();
      }}
      onMouseLeave={() => {
        setIsHovered(false);
      }}
      className="bg-white dark:bg-[#0C1A29] rounded-2xl p-4 border border-[#103A5E]/14 dark:border-[#5EC2F0]/16 hover:border-[#0587CA]/45 dark:hover:border-[#06B6D4]/45 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 shadow-[0_10px_28px_rgba(16,58,94,0.08)] dark:shadow-[0_12px_36px_rgba(3,9,18,0.55)]"
    >
      <div>
        <div className="rounded-xl overflow-hidden aspect-[16/10] bg-[#EEF4F9] dark:bg-[#07111F] border border-[#103A5E]/10 dark:border-white/5 relative">
          <Image
            src={card.image}
            alt={card.alt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {card.category && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#060D17]/85 border border-[#06B6D4]/35 text-[11px] font-mono text-[#5EC2F0]">
              {card.category}
            </span>
          )}
        </div>

        <span className="text-[#64748B] dark:text-slate-400 font-mono text-xs mt-4 block">
          {card.date}
        </span>

        <h3 className="text-foreground font-display font-semibold text-base md:text-lg leading-snug mt-2 mb-6 line-clamp-2 group-hover:text-[#0587CA] dark:group-hover:text-[#5EC2F0] transition-colors">
          {card.title}
        </h3>
      </div>

      <div>
        <PrimaryButton
          href={`/blogs/${card.slug}`}
          text="Read Article"
          size="sm"
          variant={isPrimary ? "primary" : "dark"}
          glow={false}
          arrowBg={isPrimary ? "" : "#0587CA"}
        />
      </div>
    </motion.div>
  );
}
