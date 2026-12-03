"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowUpRight, Activity } from "lucide-react";
import { SectionContainer } from "@/components/ui/section-container";
import type { FeaturedProject } from "@/data/featured-projects.data";
import { handleSectionScroll } from "@/lib/scroll-utils";

interface FeaturedWorkCardProps {
  project: FeaturedProject;
  bgColor: string;
  isFirstCard: boolean;
}

export function FeaturedWorkCard({
  project,
  bgColor,
  isFirstCard,
}: FeaturedWorkCardProps) {
  return (
    <div
      className="w-full relative transition-colors duration-300 bg-[var(--industry-bg-light)] dark:bg-[var(--industry-bg-dark)]"
      style={
        {
          "--industry-bg-light": project.lightBgColor || "#F0F6FC",
          "--industry-bg-dark": bgColor,
        } as React.CSSProperties
      }
    >
      <SectionContainer
        showTopBorder={true}
        showBottomBorder={true}
        crossMarkers={true}
        className="!p-0 !py-0 !px-0"
        containerClassName="w-full overflow-visible"
      >
        <div className="relative w-full px-5 sm:px-6 md:px-8 py-14 md:py-20 lg:py-24">
          {/* Header Area ONLY on First Card */}
          {isFirstCard && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center mb-10 sm:mb-14"
            >
              <span className="text-[#0369A1] dark:text-[#06B6D4] font-mono text-sm sm:text-base uppercase tracking-[0.14em] mb-3">
                [ Industries &amp; Impact ]
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-[42px] font-display font-bold text-foreground tracking-tight leading-[1.18] max-w-4xl mx-auto">
                Engagements Across Our{" "}
                <span className="font-serif italic font-normal text-[#0587CA] dark:text-[#5EC2F0]">
                  Core Industries.
                </span>
              </h2>
            </motion.div>
          )}

          {/* Enterprise Engagement Showcase Card */}
          <div className="rounded-3xl border border-[#103A5E]/14 dark:border-[#5EC2F0]/18 bg-white dark:bg-[#071222]/85 p-6 sm:p-8 lg:p-10 shadow-[0_20px_54px_rgba(16,58,94,0.1)] dark:shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Narrative & Offerings */}
              <div className="lg:col-span-7 flex flex-col">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider border border-[#0587CA]/30 bg-[#0587CA]/10 text-[#0369A1] dark:border-[#5EC2F0]/35 dark:bg-[#0587CA]/18 dark:text-[#5EC2F0]">
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: project.accentColor }}
                    />
                    {project.tag}
                  </span>
                  <span className="text-xs font-mono text-[#64748B] dark:text-slate-400">
                    PRACTICE // {project.id}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-display font-bold text-foreground tracking-tight leading-[1.2]">
                  {project.title}
                </h3>

                <p className="text-sm sm:text-base lg:text-[17px] text-[#475569] dark:text-slate-300 leading-relaxed mt-4">
                  {project.description}
                </p>

                {/* Key Offerings Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-6">
                  {project.offerings.map((offering) => (
                    <div
                      key={offering}
                      className="flex items-center gap-2.5 rounded-xl bg-[#F4F8FC] dark:bg-[#0D1E33] border border-[#103A5E]/10 dark:border-[#5EC2F0]/12 px-3.5 py-2.5 text-xs sm:text-sm text-[#1E293B] dark:text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0F766E] dark:text-[#4DC9A0] shrink-0" />
                      <span>{offering}</span>
                    </div>
                  ))}
                </div>

                {/* Stack Pills */}
                <div className="flex flex-wrap items-center gap-2 mt-6">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-[#EEF4F9] dark:bg-white/[0.04] border border-[#103A5E]/12 dark:border-white/10 text-xs font-mono text-[#334155] dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Telemetry Panel & Metrics */}
              <div className="lg:col-span-5 flex flex-col gap-5">
                <div className="rounded-2xl bg-[#F4F8FC] dark:bg-[#0B192B] border border-[#103A5E]/12 dark:border-[#5EC2F0]/16 p-5">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-mono text-[#334155] dark:text-slate-300 truncate">
                      {project.telemetryTitle}
                    </span>
                    <Activity
                      className="w-4 h-4 shrink-0"
                      style={{ color: project.accentColor }}
                    />
                  </div>

                  {/* Bar Telemetry Visualization */}
                  <div className="flex items-end justify-between gap-2 h-28 pt-2">
                    {project.telemetryBars.map((val, idx) => (
                      <div
                        key={idx}
                        className="flex-1 flex flex-col justify-end h-full"
                      >
                        <div
                          style={{
                            height: `${val}%`,
                            background: `linear-gradient(180deg, ${project.accentColor} 0%, #0587CA 100%)`,
                          }}
                          className="w-full rounded-t-md opacity-90"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#103A5E]/10 dark:border-[#5EC2F0]/12 flex items-center justify-between text-[11px] font-mono text-[#0F766E] dark:text-[#4DC9A0]">
                    <span>{project.telemetryStatus}</span>
                  </div>
                </div>

                {/* Metrics Row */}
                <div className="grid grid-cols-3 gap-3">
                  {project.metrics.map((metric, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl bg-[#F4F8FC] dark:bg-[#0B192B] border border-[#103A5E]/12 dark:border-[#5EC2F0]/14 p-3.5 sm:p-4 flex flex-col justify-between"
                    >
                      <span className="text-lg sm:text-2xl font-display font-bold zio-gradient-text tracking-tight">
                        {metric.value}
                      </span>
                      <span className="text-[11px] sm:text-xs text-[#475569] dark:text-slate-300 leading-snug mt-1.5">
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/#contact"
                  onClick={(e) => handleSectionScroll(e, "/#contact")}
                  className="inline-flex items-center justify-between px-4 py-3 rounded-xl bg-[#0587CA]/10 hover:bg-[#0587CA]/18 dark:bg-[#0587CA]/15 dark:hover:bg-[#0587CA]/25 border border-[#0587CA]/30 dark:border-[#06B6D4]/30 text-sm font-medium text-[#103A5E] dark:text-white transition-colors group"
                >
                  <span>Discuss a {project.tag} engagement</span>
                  <ArrowUpRight className="w-4 h-4 text-[#0587CA] dark:text-[#06B6D4] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </SectionContainer>
    </div>
  );
}

export default FeaturedWorkCard;
