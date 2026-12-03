"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  ShoppingCart,
  ShieldCheck,
  KeyRound,
  Cloud,
  Radio,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import type { ServiceItem, ServiceIconKey } from "@/data/services.data";
import Link from "next/link";
import { handleSectionScroll } from "@/lib/scroll-utils";

interface ServicePreviewCardProps {
  current: ServiceItem;
}

function getServiceIcon(key: ServiceIconKey) {
  switch (key) {
    case "code":
      return Code2;
    case "shopping":
      return ShoppingCart;
    case "shield":
      return ShieldCheck;
    case "key":
      return KeyRound;
    case "cloud":
      return Cloud;
    case "radio":
      return Radio;
  }
}

export function ServicePreviewCard({ current }: ServicePreviewCardProps) {
  const Icon = getServiceIcon(current.iconKey);

  return (
    <div className="lg:sticky lg:top-28">
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col"
        >
          {/* Bespoke ZIO TECH Technical Blueprint Visual Card */}
          <div className="relative w-full rounded-2xl overflow-hidden border border-[#103A5E]/14 dark:border-[#5EC2F0]/22 bg-gradient-to-br from-white via-[#F9FCFF] to-[#EEF5FB] dark:from-[#132338] dark:via-[#0C1A29] dark:to-[#081322] p-5 sm:p-6 shadow-[0_18px_46px_rgba(16,58,94,0.1)] dark:shadow-[0_20px_50px_rgba(3,9,18,0.8)]">
            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#06B6D4]/12 dark:bg-[#06B6D4]/15 blur-3xl pointer-events-none" />

            {/* Top Terminal Header */}
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#103A5E]/12 dark:border-[#5EC2F0]/14 relative z-10">
              <div className="w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-[#0587CA] to-[#06B6D4] flex items-center justify-center text-white shadow-[0_8px_20px_rgba(5,135,202,0.3)] dark:shadow-[0_0_24px_rgba(6,182,212,0.4)]">
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-mono text-[#0F766E] dark:text-[#4DC9A0] bg-[#0F766E]/8 dark:bg-[#4DC9A0]/10 border border-[#0F766E]/25 dark:border-[#4DC9A0]/25 px-3 py-1 rounded-full truncate max-w-[calc(100%-3.5rem)]">
                {current.stackBadge}
              </span>
            </div>

            {/* Deliverables Checklist */}
            <div className="mt-5 space-y-2.5 relative z-10">
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                What&apos;s Included
              </p>
              {current.deliverables.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-xs sm:text-[13.5px] text-[#1E293B] dark:text-slate-200"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#0F766E] dark:text-[#4DC9A0] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* 4-Step Delivery Workflow */}
            <div className="mt-5 pt-4 border-t border-[#103A5E]/12 dark:border-[#5EC2F0]/14 relative z-10">
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] dark:text-slate-400 mb-2.5">
                How We Deliver
              </p>
              <div className="grid grid-cols-2 gap-2">
                {current.workflow.map((step) => (
                  <div
                    key={step}
                    className="rounded-lg bg-[#F1F6FA] dark:bg-[#07111F]/90 border border-[#103A5E]/12 dark:border-[#5EC2F0]/14 px-3 py-1.5 text-[11px] font-mono text-[#0369A1] dark:text-[#5EC2F0]"
                  >
                    {step}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Title */}
          <h3 className="text-foreground font-display font-semibold text-xl sm:text-2xl mt-7">
            {current.title}
          </h3>

          {/* Description */}
          <p className="text-primary-text text-sm sm:text-base leading-relaxed max-w-md mt-2.5 font-sans">
            {current.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-6">
            {current.tags.map((tag) => (
              <span
                key={tag}
                className="bg-white dark:bg-[#0E1C2E] border border-[#103A5E]/14 dark:border-[#5EC2F0]/15 text-[#334155] dark:text-slate-200 text-xs px-3.5 py-1.5 rounded-full font-medium font-sans"
              >
                {tag}
              </span>
            ))}
          </div>

          <Link
            href="/#contact"
            onClick={(e) => handleSectionScroll(e, "/#contact")}
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0369A1] dark:text-[#06B6D4] hover:text-[#0F766E] dark:hover:text-[#4DC9A0] transition-colors group w-fit"
          >
            <span>Scope this service with our engineers</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default ServicePreviewCard;
