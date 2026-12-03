"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Code2,
  ShoppingCart,
  ShieldCheck,
  KeyRound,
  ArrowUpRight,
} from "lucide-react";
import {
  ENGAGEMENT_FINDER_OPTIONS,
  type EngagementFinderOption,
} from "@/data/contact.data";
import { handleSectionScroll } from "@/lib/scroll-utils";

function getFinderIcon(key: EngagementFinderOption["iconKey"]) {
  switch (key) {
    case "code":
      return Code2;
    case "shopping":
      return ShoppingCart;
    case "shield":
      return ShieldCheck;
    case "key":
      return KeyRound;
  }
}

export function EngagementFinderSection() {
  const handleSelectOption = (
    e: React.MouseEvent<HTMLButtonElement>,
    scopeValue: string
  ) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("zio-select-scope", { detail: { scope: scopeValue } })
      );
      const target = document.getElementById("contact");
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
    e.currentTarget.blur();
  };

  return (
    <section id="finder" className="relative w-full">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
      >
        <span className="text-[#0369A1] dark:text-[#06B6D4] font-mono text-sm sm:text-base uppercase tracking-[0.14em] mb-3 block">
          [ Not Sure Where To Start? ]
        </span>
        <h2 className="text-3xl md:text-4xl lg:text-[42px] font-display font-bold text-foreground tracking-tight leading-[1.18]">
          Tell Us{" "}
          <span className="font-serif italic font-normal text-[#0587CA] dark:text-[#5EC2F0]">
            What You Need.
          </span>
        </h2>
        <p className="text-primary-text text-sm sm:text-base mt-3 leading-relaxed">
          Pick the option closest to what you&apos;re after—we&apos;ll pre-fill
          your consultation scope and walk you through the approach, timeline,
          and cost.
        </p>
      </motion.div>

      {/* 4 Interactive Engagement Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {ENGAGEMENT_FINDER_OPTIONS.map((option, idx) => {
          const Icon = getFinderIcon(option.iconKey);
          return (
            <motion.button
              type="button"
              key={option.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onClick={(e) => handleSelectOption(e, option.scopeValue)}
              className="group text-left rounded-2xl bg-white dark:bg-[#0C1A29] hover:bg-[#F3F8FD] dark:hover:bg-[#132338] border border-[#103A5E]/12 dark:border-[#5EC2F0]/16 hover:border-[#0587CA]/50 dark:hover:border-[#06B6D4]/55 p-6 flex flex-col justify-between transition-all duration-300 shadow-[0_10px_30px_rgba(16,58,94,0.08)] dark:shadow-[0_12px_36px_rgba(3,9,18,0.55)] hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0587CA] dark:focus-visible:outline-[#06B6D4]"
            >
              <div>
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white mb-5 shadow-[0_8px_20px_rgba(5,135,202,0.28)] dark:shadow-[0_8px_24px_rgba(5,135,202,0.35)]"
                  style={{
                    background: "linear-gradient(135deg, #0587CA, #06B6D4)",
                  }}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <h3 className="text-lg sm:text-xl font-display font-bold text-foreground group-hover:text-[#0587CA] dark:group-hover:text-[#5EC2F0] transition-colors">
                  {option.title}
                </h3>

                <p className="text-xs sm:text-sm text-primary-text leading-relaxed mt-2.5">
                  {option.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#103A5E]/10 dark:border-[#5EC2F0]/12 flex items-center justify-between gap-2 text-xs font-mono font-semibold text-[#0F766E] dark:text-[#4DC9A0]">
                <span>{option.serviceLabel}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Fallback prompt */}
      <div className="mt-10 text-center text-sm text-[#475569] dark:text-slate-300">
        Not sure which one fits?{" "}
        <Link
          href="/#contact"
          onClick={(e) => handleSectionScroll(e, "/#contact")}
          className="text-[#0369A1] dark:text-[#06B6D4] hover:text-[#0F766E] dark:hover:text-[#4DC9A0] font-semibold underline underline-offset-4 transition-colors"
        >
          Talk to us and we&apos;ll help you figure it out →
        </Link>
      </div>
    </section>
  );
}

export default EngagementFinderSection;
