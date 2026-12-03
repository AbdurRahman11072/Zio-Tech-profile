"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BlogPost } from "@/types/blogs.types";

interface BlogGridCardProps {
  post: BlogPost;
  index: number;
}

export function BlogGridCard({ post, index }: BlogGridCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group flex flex-col w-full"
    >
      <Link
        href={`/blogs/${post.slug}`}
        className="block w-full focus-visible:outline-2 focus-visible:outline-[#06B6D4] rounded-2xl"
      >
        <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-white dark:bg-[#0C1A29] border border-[#103A5E]/14 dark:border-[#5EC2F0]/18 shadow-[0_10px_28px_rgba(16,58,94,0.09)] dark:shadow-[0_12px_36px_rgba(3,9,18,0.55)] group-hover:shadow-[0_18px_40px_rgba(5,135,202,0.16)] dark:group-hover:shadow-[0_20px_50px_rgba(6,182,212,0.18)] group-hover:border-[#0587CA]/50 dark:group-hover:border-[#06B6D4]/50 transition-all duration-500">
          <Image
            src={post.image}
            alt={post.alt || post.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#060D17]/85 border border-[#06B6D4]/35 text-[11px] font-mono text-[#5EC2F0]">
            {post.category}
          </span>
        </div>

        <div className="pt-4">
          <p className="text-xs font-mono text-[#64748B] dark:text-slate-400">
            {post.publishedAt} · {post.readingTime} · {post.author.name}
          </p>
          <h3 className="text-foreground text-base sm:text-lg font-display font-bold leading-snug tracking-tight mt-1.5 group-hover:text-[#0587CA] dark:group-hover:text-[#5EC2F0] transition-colors duration-200 line-clamp-2">
            {post.title}
          </h3>
        </div>
      </Link>
    </motion.div>
  );
}

export default BlogGridCard;
