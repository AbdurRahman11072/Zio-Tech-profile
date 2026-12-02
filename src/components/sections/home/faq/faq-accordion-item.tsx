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
          ? "bg-[#0F1F33] border-[#06B6D4]/50 shadow-[0_4px_24px_rgba(6,182,212,0.12)]"
          : "bg-[#0C1A29] border-[#5EC2F0]/14 hover:border-[#5EC2F0]/30"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 sm:p-6 text-left focus-visible:outline-2 focus-visible:outline-[#06B6D4] cursor-pointer group"
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        <div className="flex items-start sm:items-center gap-3 sm:gap-4 pr-4">
          {indexNumber !== undefined && (
            <span
              className={`shrink-0 text-xs sm:text-sm font-mono font-semibold px-2 sm:px-2.5 py-1 rounded-md transition-colors ${
                isOpen
                  ? "text-[#4DC9A0] bg-[#4DC9A0]/12"
                  : "bg-white/5 text-slate-400 group-hover:text-[#06B6D4] group-hover:bg-[#06B6D4]/10"
              }`}
            >
              {String(indexNumber).padStart(2, "0")}
            </span>
          )}
          <span
            className={`text-[16px] sm:text-[18px] font-display font-semibold tracking-tight transition-colors ${
              isOpen
                ? "text-white"
                : "text-slate-200 group-hover:text-white"
            }`}
          >
            {faq.question}
          </span>
        </div>
        <div
          className={`shrink-0 ml-2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
            isOpen
              ? "bg-primary text-white shadow-[0_0_16px_rgba(5,135,202,0.5)] rotate-180"
              : "bg-white/5 text-[#06B6D4] group-hover:bg-[#0587CA]/20"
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
              <span className="inline-block mb-2 text-[11px] font-mono font-medium tracking-wide uppercase px-2 py-0.5 rounded bg-[#0587CA]/15 text-[#5EC2F0] border border-[#5EC2F0]/25">
                {faq.category}
              </span>
            )}
            <p className="text-[14px] sm:text-[15px] text-slate-300 leading-relaxed max-w-3xl">
              {faq.answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
