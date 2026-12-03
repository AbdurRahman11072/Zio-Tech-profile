"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ShieldCheck,
  Zap,
  Activity,
  Server,
  Lock,
} from "lucide-react";
import { fadeUp } from "@/lib/animations";
import { PrimaryButton } from "@/components/ui/primary-button";

const TICKER_ITEMS = [
  "Node.js",
  "React",
  "AWS Cloud",
  "MySQL",
  "Docker",
  "ISO 27001-aligned practices",
  "24/7 monitored infrastructure",
  "ISO 9001 & CISA Certified",
  "SSLCommerz · bKash · Nagad",
];

const TELEMETRY_BARS = [46, 62, 54, 78, 69, 88, 95];

export function HeroSection() {
  const repeatedTicker = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="w-full flex flex-col bg-background">
      <div className="relative w-full overflow-hidden bg-background">
        {/* Subtle Architectural Grid Backdrop (adapts cleanly to light and dark mode) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 pointer-events-none select-none opacity-65 dark:opacity-45"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
            maskImage:
              "radial-gradient(ellipse 85% 70% at 50% 25%, black 30%, transparent 100%)",
          }}
        />

        {/* Ambient ZIO TECH Cyan & Indigo Glow Blobs */}
        <div
          aria-hidden="true"
          className="absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full bg-[#06B6D4]/12 dark:bg-[#06B6D4]/14 blur-[140px] pointer-events-none z-0"
        />
        <div
          aria-hidden="true"
          className="absolute top-1/3 right-1/5 w-[440px] h-[440px] rounded-full bg-[#0587CA]/10 dark:bg-[#6366F1]/12 blur-[140px] pointer-events-none z-0"
        />

        {/* Main Hero Content */}
        <section className="relative z-10 w-full">
          <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-5 sm:px-6 pt-32 sm:pt-36 md:pt-40 pb-12 md:pb-16 w-full max-w-6xl mx-auto">
            {/* Spinning Cyan Brand Border Badge */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="relative p-[1px] inline-flex items-center justify-center overflow-hidden rounded-full mb-6 sm:mb-8 group transition-all duration-300 bg-[#0587CA]/25 dark:bg-[#5EC2F0]/20 shadow-[0_6px_22px_rgba(5,135,202,0.12)] dark:shadow-[0_0_24px_rgba(6,182,212,0.14)]"
            >
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 4,
                    ease: "linear",
                  }}
                  style={{
                    background:
                      "conic-gradient(from 0deg, transparent 0%, transparent 72%, #06B6D4 90%, #4DC9A0 98%, transparent 100%)",
                  }}
                  className="w-[500px] h-[500px] shrink-0 opacity-90"
                />
              </div>

              <div className="relative z-10 flex items-center gap-2.5 bg-white dark:bg-[#0C1A29] px-4 py-2 rounded-full">
                <span className="w-2 h-2 rounded-full bg-[#0587CA] dark:bg-[#06B6D4] animate-pulse" />
                <span className="text-[11px] sm:text-[12.5px] font-mono font-semibold uppercase tracking-[0.14em] text-[#0369A1] dark:text-[#5EC2F0]">
                  IT Services &amp; Consultancy · Est. 2019
                </span>
              </div>
            </motion.div>

            {/* Main Display Headline */}
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
              className="text-[32px] sm:text-5xl md:text-6xl lg:text-[64px] font-bold font-display text-foreground text-center leading-[1.14] tracking-[-0.03em] max-w-5xl mx-auto text-balance"
            >
              Your trusted IT{" "}
              <span className="font-serif italic font-normal text-[#0587CA] dark:text-[#5EC2F0]">
                &amp;
              </span>{" "}
              telecom partner enabling secure,{" "}
              <span className="zio-gradient-text font-serif italic font-normal">
                scalable business growth.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
              className="mt-5 sm:mt-6 text-[#475569] dark:text-slate-300 text-center font-normal text-base md:text-[18px] lg:text-[20px] leading-[1.7] max-w-3xl mx-auto font-sans text-balance px-2 sm:px-0"
            >
              ZIO TECH LIMITED delivers secure, resilient, and integrated IT and
              telecommunications solutions—from custom software and cloud
              infrastructure to advanced network systems and enterprise
              automation.
            </motion.p>

            {/* Dual CTA Row */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={3}
              className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full"
            >
              <PrimaryButton
                text="Book a Free Consultation"
                href="/#contact"
                variant="primary"
                size="md"
                glow="md"
              />
              <PrimaryButton
                text="Explore Our Services"
                href="/#services"
                variant="outline"
                size="md"
                glow={false}
              />
            </motion.div>

            {/* Trustline */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={4}
              className="mt-7 inline-flex items-center gap-2 text-xs sm:text-sm text-[#475569] dark:text-slate-400 font-sans"
            >
              <CheckCircle2 className="w-4 h-4 text-[#0F766E] dark:text-[#4DC9A0] shrink-0" />
              <span>
                Node.js · React · AWS · MySQL — production stacks we build and
                support
              </span>
            </motion.div>
          </div>
        </section>

        {/* Live Enterprise Operations & Security Dashboard Panel */}
        <section className="relative z-10 w-full px-5 sm:px-6 md:px-8 pb-12 md:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-5xl mx-auto rounded-3xl p-[1px] bg-gradient-to-br from-[#0587CA]/35 via-[#103A5E]/15 to-[#0F766E]/30 dark:from-[#06B6D4]/50 dark:via-[#5EC2F0]/15 dark:to-[#4DC9A0]/35 shadow-[0_24px_64px_rgba(16,58,94,0.12)] dark:shadow-[0_28px_80px_rgba(3,9,18,0.85)]"
          >
            <div className="rounded-3xl bg-gradient-to-br from-white via-[#F9FCFF] to-[#EFF6FC] dark:from-[#132338] dark:via-[#0C1A29] dark:to-[#081322] p-5 sm:p-8 md:p-10 relative overflow-hidden">
              {/* Top Console Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#103A5E]/12 dark:border-[#5EC2F0]/15">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-500/60" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0587CA]/80 dark:bg-[#06B6D4]/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0F766E] dark:bg-[#4DC9A0]" />
                  </div>
                  <span className="text-xs sm:text-sm font-mono text-[#334155] dark:text-slate-300">
                    zio-tech // enterprise-infrastructure-monitor
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0F766E]/10 dark:bg-[#4DC9A0]/15 border border-[#0F766E]/25 dark:border-[#4DC9A0]/35 text-[#0F766E] dark:text-[#4DC9A0] text-xs font-mono font-semibold">
                    <span className="w-2 h-2 rounded-full bg-[#0F766E] dark:bg-[#4DC9A0] animate-pulse" />
                    LIVE
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0587CA]/10 dark:bg-[#0587CA]/15 border border-[#0587CA]/25 dark:border-[#5EC2F0]/25 text-[#0369A1] dark:text-[#5EC2F0] text-xs font-mono">
                    ISO 27001 · CISA
                  </span>
                </div>
              </div>

              {/* Dashboard Body Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 pt-6 sm:pt-8 items-center">
                {/* Left: 7-Bar Animated Telemetry Chart */}
                <div className="lg:col-span-7 bg-[#F1F6FA] dark:bg-[#07111F]/80 border border-[#103A5E]/10 dark:border-[#5EC2F0]/12 rounded-2xl p-5 sm:p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-[#0369A1] dark:text-[#06B6D4]">
                        System Throughput &amp; Availability
                      </p>
                      <h2 className="text-base sm:text-lg font-display font-semibold text-foreground mt-0.5">
                        Multi-Zone Cloud &amp; Telecom Mesh
                      </h2>
                    </div>
                    <Activity className="w-5 h-5 text-[#0F766E] dark:text-[#4DC9A0]" />
                  </div>

                  <div className="flex items-end justify-between gap-2.5 sm:gap-4 h-36 sm:h-44 px-1">
                    {TELEMETRY_BARS.map((height, idx) => (
                      <div
                        key={idx}
                        className="flex-1 flex flex-col items-center justify-end h-full gap-2"
                      >
                        <motion.div
                          initial={{ scaleY: 0.15 }}
                          animate={{ scaleY: 1 }}
                          transition={{
                            duration: 0.9,
                            delay: 0.2 + idx * 0.08,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          style={{
                            height: `${height}%`,
                            transformOrigin: "bottom",
                            background:
                              "linear-gradient(180deg, #06B6D4 0%, #0587CA 55%, #6366F1 100%)",
                          }}
                          className="w-full max-w-[44px] rounded-t-lg shadow-[0_4px_14px_rgba(5,135,202,0.25)] dark:shadow-[0_0_20px_rgba(6,182,212,0.28)]"
                        />
                        <span className="text-[10px] font-mono text-[#64748B] dark:text-slate-400">
                          N0{idx + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: SLA Metrics & Security Chips */}
                <div className="lg:col-span-5 flex flex-col gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-[#F1F6FA] dark:bg-[#07111F]/80 border border-[#103A5E]/10 dark:border-[#5EC2F0]/15 p-4 sm:p-5 text-left">
                      <span className="text-2xl sm:text-3xl font-display font-bold zio-gradient-text">
                        99.9%
                      </span>
                      <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 mt-1">
                        Uptime SLA
                      </p>
                    </div>
                    <div className="rounded-2xl bg-[#F1F6FA] dark:bg-[#07111F]/80 border border-[#103A5E]/10 dark:border-[#5EC2F0]/15 p-4 sm:p-5 text-left">
                      <span className="text-2xl sm:text-3xl font-display font-bold text-[#0F766E] dark:text-[#4DC9A0]">
                        24/7
                      </span>
                      <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 mt-1">
                        Monitoring
                      </p>
                    </div>
                  </div>

                  {/* Feature Chips */}
                  <div className="space-y-2.5 text-left">
                    <div className="flex items-center gap-3 rounded-xl bg-white dark:bg-[#0B192B] border border-[#103A5E]/10 dark:border-[#5EC2F0]/15 px-4 py-3 shadow-xs dark:shadow-none">
                      <ShieldCheck className="w-4 h-4 text-[#0F766E] dark:text-[#4DC9A0] shrink-0" />
                      <span className="text-xs sm:text-sm text-[#1E293B] dark:text-slate-200 font-medium">
                        Enterprise-grade security &amp; IT audits
                      </span>
                    </div>
                    <div className="flex items-center gap-3 rounded-xl bg-white dark:bg-[#0B192B] border border-[#103A5E]/10 dark:border-[#5EC2F0]/15 px-4 py-3 shadow-xs dark:shadow-none">
                      <Zap className="w-4 h-4 text-[#0587CA] dark:text-[#06B6D4] shrink-0" />
                      <span className="text-xs sm:text-sm text-[#1E293B] dark:text-slate-200 font-medium">
                        Fast deployment cycles with CI/CD QA
                      </span>
                    </div>
                    <div className="flex items-center gap-3 rounded-xl bg-white dark:bg-[#0B192B] border border-[#103A5E]/10 dark:border-[#5EC2F0]/15 px-4 py-3 shadow-xs dark:shadow-none">
                      <Lock className="w-4 h-4 text-[#0369A1] dark:text-[#5EC2F0] shrink-0" />
                      <span className="text-xs sm:text-sm text-[#1E293B] dark:text-slate-200 font-medium">
                        Zero-Trust API auth &amp; TLS 1.3 hardening
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Tech & Compliance Continuous Ticker */}
        <div className="relative z-10 w-full border-t border-[#103A5E]/10 dark:border-[#5EC2F0]/14 bg-[#EEF4F9]/90 dark:bg-[#081322]/85 py-3.5 overflow-hidden">
          <div className="animate-marquee flex items-center">
            {repeatedTicker.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 px-5 text-xs sm:text-sm font-mono text-[#334155] dark:text-slate-300 shrink-0"
              >
                <Server className="w-3.5 h-3.5 text-[#0587CA] dark:text-[#06B6D4]" />
                <span>{item}</span>
                <span className="text-[#0F766E]/55 dark:text-[#4DC9A0]/60">•</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
