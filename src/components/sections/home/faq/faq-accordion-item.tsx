"use client";

import React from "react";
import { Plus, Minus } from "lucide-react";
import { FaqItem } from "@/data/faq.data";

export interface FaqAccordionItemProps {
  faq: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
  indexNumber?: number;
  showCategory?: boolean;
}

export function FaqAccordionItem({
  faq,
  isOpen,
  onToggle,
  indexNumber,
  showCategory = false,
}: FaqAccordionItemProps) {
  const panelId = `faq-panel-${faq.id || indexNumber}`;

  return (
    <div
      className={`w-full rounded-xl overflow-hidden transition-all duration-300 border ${
        isOpen
          ? "bg-[#F3F9FE] dark:bg-[#0F1F33] border-[#0587CA]/45 dark:border-[#06B6D4]/50 shadow-[0_8px_24px_rgba(5,135,202,0.1)] dark:shadow-[0_4px_24px_rgba(6,182,212,0.12)]"
          : "bg-white dark:bg-[#0C1A29] border-[#103A5E]/12 dark:border-[#5EC2F0]/14 hover:border-[#0587CA]/35 dark:hover:border-[#5EC2F0]/30 shadow-xs dark:shadow-none"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 sm:p-6 text-left focus-visible:outline-2 focus-visible:outline-[#0587CA] dark:focus-visible:outline-[#06B6D4] cursor-pointer group"
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        <div className="flex items-start sm:items-center gap-3 sm:gap-4 pr-4">
          {indexNumber !== undefined && (
            <span
              className={`shrink-0 text-xs sm:text-sm font-mono font-semibold px-2 sm:px-2.5 py-1 rounded-md transition-colors ${
                isOpen
                  ? "text-[#0F766E] dark:text-[#4DC9A0] bg-[#0F766E]/10 dark:bg-[#4DC9A0]/12"
                  : "bg-[#EEF4F9] dark:bg-white/5 text-[#475569] dark:text-slate-400 group-hover:text-[#0369A1] dark:group-hover:text-[#06B6D4] group-hover:bg-[#0587CA]/10 dark:group-hover:bg-[#06B6D4]/10"
              }`}
            >
              {String(indexNumber).padStart(2, "0")}
            </span>
          )}
          <span
            className={`text-[16px] sm:text-[18px] font-display font-semibold tracking-tight transition-colors ${
              isOpen
                ? "text-foreground"
                : "text-[#1E293B] dark:text-slate-200 group-hover:text-foreground"
            }`}
          >
            {faq.question}
          </span>
        </div>
        <div
          className={`shrink-0 ml-2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
            isOpen
              ? "bg-primary text-white shadow-[0_0_16px_rgba(5,135,202,0.45)] rotate-180"
              : "bg-[#EEF4F9] dark:bg-white/5 text-[#0587CA] dark:text-[#06B6D4] group-hover:bg-[#0587CA]/15 dark:group-hover:bg-[#0587CA]/20"
          }`}
        >
          {isOpen ? (
            <Minus className="w-4 h-4 stroke-[2.5]" />
          ) : (
            <Plus className="w-4 h-4 stroke-[2.5]" />
          )}
        </div>
      </button>

      <div
        id={panelId}
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-5 sm:px-6 pb-6 pt-0">
            {showCategory && faq.category && (
              <span className="inline-block mb-2 text-[11px] font-mono font-medium tracking-wide uppercase px-2 py-0.5 rounded bg-[#0587CA]/10 dark:bg-[#0587CA]/15 text-[#0369A1] dark:text-[#5EC2F0] border border-[#0587CA]/25 dark:border-[#5EC2F0]/25">
                {faq.category}
              </span>
            )}
            <p className="text-[14px] sm:text-[15px] text-[#475569] dark:text-slate-300 leading-relaxed max-w-3xl">
              {faq.answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
