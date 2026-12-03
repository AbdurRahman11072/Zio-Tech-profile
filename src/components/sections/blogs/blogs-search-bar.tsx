"use client";

import React from "react";
import { Search, X } from "lucide-react";

interface BlogsSearchBarProps {
  value: string;
  onChange: (val: string) => void;
  className?: string;
}

export function BlogsSearchBar({
  value,
  onChange,
  className = "",
}: BlogsSearchBarProps) {
  return (
    <search className={`relative w-full max-w-xl mx-auto block ${className}`}>
      <div className="relative flex items-center w-full bg-white/95 dark:bg-[#0C1A29]/90 backdrop-blur-md border border-[#103A5E]/16 dark:border-[#5EC2F0]/22 hover:border-[#0587CA]/50 dark:hover:border-[#06B6D4]/45 focus-within:border-[#0587CA] dark:focus-within:border-[#06B6D4] rounded-xl transition-all duration-300 shadow-[0_8px_24px_rgba(16,58,94,0.08)] dark:shadow-[0_8px_30px_rgba(3,9,18,0.45)]">
        <div className="pl-4 sm:pl-5 pr-2 text-[#64748B] dark:text-slate-400 pointer-events-none flex items-center">
          <Search className="w-5 h-5 stroke-[2]" />
        </div>
        <label htmlFor="blog-search-input" className="visually-hidden">
          Search ZIO TECH articles
        </label>
        <input
          id="blog-search-input"
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search cybersecurity, cloud, eCommerce, telecom..."
          className="w-full py-3.5 sm:py-4 pr-10 bg-transparent text-foreground placeholder:text-[#64748B] dark:placeholder:text-slate-400 text-sm sm:text-base focus:outline-none font-sans"
        />

        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute right-3 p-1.5 rounded-full text-[#64748B] dark:text-slate-400 hover:text-foreground dark:hover:text-white hover:bg-[#EEF4F9] dark:hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </search>
  );
}

export default BlogsSearchBar;
