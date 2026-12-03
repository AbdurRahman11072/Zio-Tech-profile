"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Check, Copy, Share2, Bookmark } from "lucide-react";
import { BlogPost } from "@/types/blogs.types";
import { SectionContainer } from "@/components/ui/section-container";

interface BlogDetailContentProps {
  post: BlogPost;
}

export function BlogDetailContent({ post }: BlogDetailContentProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <SectionContainer
      showTopBorder={true}
      showBottomBorder={false}
      crossMarkers={true}
      noPadding={true}
      containerClassName="bg-background"
    >
      <article className="relative w-full pt-16 md:pt-24 pb-16 md:pb-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
          {post.keyTakeaways && post.keyTakeaways.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-10 sm:mb-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#EAF4FD] via-white to-[#EEF7F6] dark:from-[#0587CA]/15 dark:via-[#0C1A29] dark:to-[#081322] border border-[#0587CA]/25 dark:border-[#06B6D4]/30 shadow-md dark:shadow-lg"
            >
              <div className="flex items-center gap-2.5 mb-4 text-[#0369A1] dark:text-[#06B6D4]">
                <Sparkles className="w-5 h-5 stroke-[2]" />
                <h2 className="text-base sm:text-lg font-display font-bold tracking-tight text-foreground">
                  Key Takeaways
                </h2>
              </div>
              <ul className="space-y-3">
                {post.keyTakeaways.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm sm:text-[15px] text-[#334155] dark:text-slate-200"
                  >
                    <div className="w-5 h-5 rounded-full bg-[#0F766E]/12 dark:bg-[#4DC9A0]/20 text-[#0F766E] dark:text-[#4DC9A0] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          {post.excerpt && post.excerpt.trim().length > 0 && (
            <div className="mb-10 sm:mb-12 pl-5 sm:pl-6 border-l-2 border-[#0587CA] dark:border-[#06B6D4] py-1">
              <p className="text-lg sm:text-xl text-[#1E293B] dark:text-slate-200 font-serif italic leading-relaxed">
                &ldquo;{post.excerpt.trim()}&rdquo;
              </p>
            </div>
          )}

          <div className="text-[#334155] dark:text-slate-300 text-base sm:text-lg leading-relaxed font-sans space-y-6">
            {post.content.split("\n\n").map((paragraph, index) => {
              if (paragraph.startsWith("## ")) {
                return (
                  <h2
                    key={index}
                    className="text-2xl sm:text-3xl font-display font-bold text-foreground tracking-tight pt-8 pb-2 border-b border-[#103A5E]/12 dark:border-[#5EC2F0]/14"
                  >
                    {paragraph.replace("## ", "")}
                  </h2>
                );
              }
              if (paragraph.startsWith("### ")) {
                return (
                  <h3
                    key={index}
                    className="text-xl sm:text-2xl font-display font-semibold text-[#0369A1] dark:text-[#5EC2F0] tracking-tight pt-4 pb-1"
                  >
                    {paragraph.replace("### ", "")}
                  </h3>
                );
              }
              if (paragraph.startsWith("> ")) {
                return (
                  <blockquote
                    key={index}
                    className="p-5 sm:p-6 my-6 bg-[#F1F6FA] dark:bg-[#0C1A29] border-l-4 border-[#0587CA] dark:border-[#06B6D4] rounded-r-xl italic text-[#1E293B] dark:text-slate-200 text-base sm:text-lg"
                  >
                    {paragraph.replace("> ", "")}
                  </blockquote>
                );
              }
              if (paragraph.includes("• ") || paragraph.startsWith("- ")) {
                const lines = paragraph
                  .split("\n")
                  .filter((l) => l.trim().length > 0);
                const isAllBullets = lines.every(
                  (l) => l.trim().startsWith("• ") || l.trim().startsWith("- ")
                );
                if (isAllBullets) {
                  return (
                    <ul key={index} className="space-y-2.5 my-4 pl-1">
                      {lines.map((line, lIdx) => (
                        <li
                          key={lIdx}
                          className="flex items-start gap-3 text-[#334155] dark:text-slate-300 text-base sm:text-[17px]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E] dark:bg-[#4DC9A0] shrink-0 mt-2.5" />
                          <span className="leading-relaxed">
                            {line.replace(/^[•\-]\s*/, "")}
                          </span>
                        </li>
                      ))}
                    </ul>
                  );
                }
              }

              return (
                <p
                  key={index}
                  className="text-[#334155] dark:text-slate-300 font-normal leading-[1.85] whitespace-pre-line"
                >
                  {paragraph}
                </p>
              );
            })}
          </div>

          {post.tags && post.tags.length > 0 && (
            <div className="mt-12 pt-6 border-t border-[#103A5E]/12 dark:border-[#5EC2F0]/14 flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#64748B] dark:text-slate-400 font-semibold flex items-center gap-1.5 mr-2">
                <Bookmark className="w-3.5 h-3.5 text-[#0587CA] dark:text-[#06B6D4]" />
                Tags:
              </span>
              {post.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-white dark:bg-[#0C1A29] text-[#334155] dark:text-slate-200 border border-[#103A5E]/14 dark:border-[#5EC2F0]/18"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0C1A29] border border-[#103A5E]/14 dark:border-[#5EC2F0]/16 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs dark:shadow-none">
            <div className="flex items-center gap-2.5 text-foreground font-semibold text-sm">
              <Share2 className="w-4 h-4 text-[#0587CA] dark:text-[#06B6D4]" />
              <span>Share this article:</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F1F6FA] hover:bg-[#E4EEF7] dark:bg-white/5 dark:hover:bg-white/10 border border-[#103A5E]/14 dark:border-white/10 text-xs font-medium text-foreground dark:text-white transition-all cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#4DC9A0]" />
                    <span className="text-[#0F766E] dark:text-[#4DC9A0]">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#475569] dark:text-slate-300" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>

              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                  typeof window !== "undefined" ? window.location.href : "https://ziotechnology.net"
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg bg-primary hover:bg-[#046BA3] text-xs font-semibold text-white transition-all"
              >
                Share on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </article>
    </SectionContainer>
  );
}

export default BlogDetailContent;
