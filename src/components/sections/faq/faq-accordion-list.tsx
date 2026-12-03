"use client";

import React from "react";
import { ChevronDown, ChevronUp, Search } from "lucide-react";
import { FaqItem } from "@/data/faq.data";
import { FaqAccordionItem } from "@/components/sections/home/faq/faq-accordion-item";

interface FaqAccordionListProps {
  faqs: FaqItem[];
  totalCount: number;
  selectedCategory?: string;
  openIndexes: Record<number, boolean>;
  onToggleFaq: (index: number) => void;
  onExpandAll: () => void;
  onCollapseAll: () => void;
  areAllExpanded: boolean;
  searchQuery?: string;
  onResetSearch?: () => void;
}

export function FaqAccordionList({
  faqs,
  totalCount,
  selectedCategory = "All",
  openIndexes,
  onToggleFaq,
  onExpandAll,
  onCollapseAll,
  areAllExpanded,
  searchQuery = "",
  onResetSearch,
}: FaqAccordionListProps) {
  return (
    <div className="lg:col-span-8 flex flex-col">
      <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#103A5E]/12 dark:border-[#5EC2F0]/14 text-sm">
        <div className="text-primary-text font-medium">
          Showing <span className="text-foreground font-semibold">{faqs.length}</span>{" "}
          of {totalCount} Questions
          {selectedCategory !== "All" && (
            <span className="ml-1 text-[#0369A1] dark:text-[#06B6D4]">
              in &quot;{selectedCategory}&quot;
            </span>
          )}
        </div>

        {faqs.length > 0 && (
          <button
            type="button"
            onClick={areAllExpanded ? onCollapseAll : onExpandAll}
            className="inline-flex items-center gap-1.5 text-[#0369A1] dark:text-[#06B6D4] hover:text-foreground dark:hover:text-white transition-colors cursor-pointer text-xs sm:text-sm font-medium"
          >
            {areAllExpanded ? (
              <>
                <ChevronUp className="w-4 h-4" />
                <span>Collapse All</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                <span>Expand All</span>
              </>
            )}
          </button>
        )}
      </div>

      {faqs.length > 0 ? (
        <div className="flex flex-col space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = !!openIndexes[index];
            return (
              <FaqAccordionItem
                key={faq.question}
                faq={faq}
                isOpen={isOpen}
                onToggle={() => onToggleFaq(index)}
                indexNumber={index + 1}
                showCategory={true}
              />
            );
          })}
        </div>
      ) : (
        <div className="w-full py-16 px-6 text-center bg-white dark:bg-[#0C1A29] border border-[#103A5E]/14 dark:border-[#5EC2F0]/16 rounded-2xl">
          <div className="w-14 h-14 rounded-full bg-[#EEF4F9] dark:bg-white/5 border border-[#103A5E]/14 dark:border-[#5EC2F0]/20 flex items-center justify-center text-[#0587CA] dark:text-[#06B6D4] mx-auto mb-4">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-display font-bold text-foreground mb-2">
            No matching questions found
          </h3>
          <p className="text-primary-text text-sm max-w-md mx-auto mb-6">
            We couldn&apos;t find any questions matching &quot;{searchQuery}&quot;.
            Try another keyword or reset the filter.
          </p>
          {onResetSearch && (
            <button
              type="button"
              onClick={onResetSearch}
              className="px-5 py-2.5 rounded-full bg-primary text-white text-sm font-semibold hover:bg-[#046BA3] transition-colors cursor-pointer"
            >
              Reset Search &amp; Filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default FaqAccordionList;
