"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BlogAuthor } from "@/types/blogs.types";
import { Globe } from "lucide-react";
import { SectionContainer } from "@/components/ui/section-container";
import { motion } from "framer-motion";

interface BlogAuthorBioProps {
  author: BlogAuthor;
}

export function BlogAuthorBio({ author }: BlogAuthorBioProps) {
  return (
    <SectionContainer
      showTopBorder={false}
      showBottomBorder={false}
      crossMarkers={false}
      noPadding={true}
      containerClassName="bg-background"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 pb-16 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-stretch overflow-hidden rounded-2xl bg-white dark:bg-[#0C1A29] border border-[#103A5E]/14 dark:border-[#5EC2F0]/18 shadow-[0_10px_28px_rgba(16,58,94,0.08)] dark:shadow-[0_8px_28px_rgba(3,9,18,0.45)] text-left"
        >
          <div className="relative w-[30%] min-w-24 max-w-52 shrink-0 bg-[#EEF4F9] dark:bg-[#07111F]">
            <Image
              src={author.image}
              alt={author.name}
              fill
              sizes="(max-width: 640px) 30vw, 208px"
              className="object-cover object-top"
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 p-5 sm:p-6 lg:p-8">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <span className="text-[#0369A1] dark:text-[#06B6D4] font-mono text-xs font-semibold uppercase tracking-wider">
                  Written By
                </span>
                <h3 className="text-xl font-display font-bold text-foreground tracking-tight">
                  {author.name}
                </h3>
                <p className="text-[#0587CA] dark:text-[#5EC2F0] text-xs sm:text-sm font-medium">
                  {author.role} at ZIO TECH LIMITED
                </p>
              </div>

              <div className="flex shrink-0 items-start gap-2">
                {author.socials?.linkedin && (
                  <Link
                    href={author.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EEF4F9] dark:bg-[#132338] text-[#334155] dark:text-slate-300 transition-colors hover:bg-primary hover:text-white"
                    aria-label={`${author.name} LinkedIn Profile`}
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.762-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </Link>
                )}
                <Link
                  href={author.socials?.website ?? "https://ziotechnology.net"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EEF4F9] dark:bg-[#132338] text-[#334155] dark:text-slate-300 transition-colors hover:bg-primary hover:text-white"
                  aria-label="ZIO TECH LIMITED Website"
                >
                  <Globe className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <p className="text-[#475569] dark:text-slate-300 text-sm leading-relaxed font-normal max-w-[480px]">
              {author.bio ||
                "Engineering secure, resilient software, cloud, and telecommunications platforms at ZIO TECH LIMITED."}
            </p>
          </div>
        </motion.div>
      </div>
    </SectionContainer>
  );
}

export default BlogAuthorBio;
