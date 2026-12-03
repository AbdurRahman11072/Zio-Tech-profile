"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BlogAuthor } from "@/types/blogs.types";
import { ZioLogo } from "@/components/ui/zio-logo";

interface AuthorCardProps {
  author: BlogAuthor;
  index: number;
}

export function AuthorCard({ author, index }: AuthorCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative overflow-hidden transition-all duration-300 shadow-[0_12px_32px_rgba(16,58,94,0.1)] dark:shadow-[0_16px_40px_rgba(3,9,18,0.65)] flex flex-col"
    >
      <div className="relative w-full aspect-[4/4.6] overflow-hidden rounded-xl border border-[#103A5E]/14 dark:border-[#5EC2F0]/18 bg-[#EEF4F9] dark:bg-[#0C1A29]">
        <Image
          src={author.image}
          alt={author.name}
          fill
          priority={index === 0}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-[#06B6D4]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </div>

      <div className="w-full mt-4 rounded-xl px-5 py-3 bg-white dark:bg-[#0C1A29] border border-[#103A5E]/14 dark:border-[#5EC2F0]/18 flex items-center justify-between gap-3 relative z-10">
        <div className="flex flex-col min-w-0">
          <h3 className="text-foreground font-display font-bold text-lg sm:text-xl tracking-tight leading-snug truncate">
            {author.name}
          </h3>
          <p className="text-[#0369A1] dark:text-[#5EC2F0] text-sm font-medium mt-0.5 tracking-tight truncate">
            {author.role}
          </p>
        </div>

        <div className="w-11 h-11 rounded-xl bg-[#EEF5FB] dark:bg-[#132338] border border-[#0587CA]/30 dark:border-[#06B6D4]/35 flex items-center justify-center p-2 shrink-0 group-hover:scale-105 transition-all duration-300">
          <ZioLogo
            variant="icon"
            alt={author.badgeAlt || "ZIO TECH Badge"}
            width={30}
            height={30}
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </motion.div>
  );
}

export default AuthorCard;
