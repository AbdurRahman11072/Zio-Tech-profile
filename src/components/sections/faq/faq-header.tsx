"use client";

import React from "react";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";

interface FaqHeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export function FaqHeader({
  searchQuery,
  onSearchChange,
  categories,
  selectedCategory,
  onSelectCategory,
}: FaqHeaderProps) {
  return (
    <div className="relative w-full pt-32 lg:pt-40 pb-14 sm:pb-16 overflow-hidden">
      {/* ZIO TECH Navy + Cyan Atmospheric Backdrop */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[820px] h-[360px] bg-[#06B6D4]/12 dark:bg-[#06B6D4]/16 rounded-full blur-[140px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#EAF2FA]/60 via-[#F7FAFC]/80 to-[#F7FAFC] dark:from-[#081322]/40 dark:via-[#060D17]/80 dark:to-[#060D17]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
        <span className="text-[#0369A1] dark:text-[#06B6D4] font-mono text-xs sm:text-sm uppercase tracking-[0.14em] mb-3 inline-block">
          [ Support Center ]
        </span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl lg:text-[58px] text-foreground font-display font-bold tracking-tight leading-[1.14] mb-6"
        >
          Frequently Asked{" "}
          <span className="font-serif italic font-normal text-[#0587CA] dark:text-[#5EC2F0]">
            Questions
          </span>
        </motion.h1>

        {/* Search Input wrapped in semantic <search> */}
        <search className="max-w-xl mx-auto mb-6">
          <div className="relative flex items-center bg-white dark:bg-[#0C1A29] border border-[#103A5E]/16 dark:border-[#5EC2F0]/22 focus-within:border-[#0587CA] dark:focus-within:border-[#06B6D4] rounded-xl shadow-[0_8px_24px_rgba(16,58,94,0.08)] dark:shadow-lg">
            <Search className="w-5 h-5 text-[#64748B] dark:text-slate-400 ml-4 shrink-0" />
            <label htmlFor="faq-search-input" className="visually-hidden">
              Search ZIO TECH FAQs
            </label>
            <input
              id="faq-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search services, security audits, payment gateways..."
              className="w-full py-3.5 px-3 bg-transparent text-foreground placeholder:text-[#64748B] dark:placeholder:text-slate-400 text-sm sm:text-base outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear FAQ search"
                className="p-2 mr-2 text-[#64748B] dark:text-slate-400 hover:text-foreground dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </search>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                type="button"
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
                  active
                    ? "bg-primary text-white border-[#0587CA] dark:border-[#06B6D4] shadow-[0_4px_16px_rgba(5,135,202,0.3)] dark:shadow-[0_0_18px_rgba(5,135,202,0.4)]"
                    : "bg-white dark:bg-[#0C1A29] text-[#475569] dark:text-slate-300 border-[#103A5E]/15 dark:border-[#5EC2F0]/18 hover:text-foreground dark:hover:text-white hover:border-[#0587CA]/40 dark:hover:border-[#06B6D4]/40"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default FaqHeader;
