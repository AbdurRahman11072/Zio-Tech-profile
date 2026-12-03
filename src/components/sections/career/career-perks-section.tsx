"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Gift,
  CalendarCheck,
  Cpu,
  ShieldCheck,
  Sparkles,
  Laptop,
} from "lucide-react";
import { EMPLOYEE_BENEFITS } from "@/data/career.data";
import { SectionContainer } from "@/components/ui/section-container";

function renderBenefitIcon(iconName: string) {
  switch (iconName) {
    case "remote":
      return <Laptop className="w-6 h-6 text-[#0587CA] stroke-[2]" />;
    case "bonus":
      return <Gift className="w-6 h-6 text-[#0587CA] stroke-[2]" />;
    case "leave":
      return <CalendarCheck className="w-6 h-6 text-[#0587CA] stroke-[2]" />;
    case "fund":
      return <Cpu className="w-6 h-6 text-[#0587CA] stroke-[2]" />;
    case "health":
      return <ShieldCheck className="w-6 h-6 text-[#0587CA] stroke-[2]" />;
    case "performance":
    default:
      return <Sparkles className="w-6 h-6 text-[#0587CA] stroke-[2]" />;
  }
}

export function CareerPerksSection() {
  return (
    <SectionContainer
      showTopBorder={true}
      showBottomBorder={true}
      showVerticalBorders={false}
      crossMarkers={true}
      noPadding={true}
      containerClassName="bg-[#EEF4FA] dark:bg-[#060D17]"
      backgroundContent={
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none opacity-45 dark:opacity-25 z-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-[440px] bg-[radial-gradient(ellipse_90%_70%_at_50%_100%,rgba(5,135,202,0.12)_0%,rgba(6,182,212,0.05)_50%,transparent_80%)] dark:bg-[radial-gradient(ellipse_90%_70%_at_50%_100%,rgba(6,182,212,0.22)_0%,rgba(5,135,202,0.08)_50%,transparent_80%)] pointer-events-none z-0" />
        </>
      }
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-6 lg:px-8 py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="text-[#0369A1] dark:text-[#06B6D4] font-mono text-sm uppercase tracking-[0.14em] mb-3 inline-block">
            [ Culture &amp; Perks ]
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-display font-bold text-foreground tracking-tight">
            Why Engineers Thrive at{" "}
            <span className="font-serif italic font-normal text-[#0587CA] dark:text-[#5EC2F0]">
              ZIO TECH LIMITED
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {EMPLOYEE_BENEFITS.map((benefit, idx) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: (idx % 3) * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="bg-white text-[#10192B] border border-[#103A5E]/10 dark:border-transparent rounded-[22px] p-7 sm:p-8 flex flex-col justify-start shadow-[0_12px_32px_rgba(16,58,94,0.1)] dark:shadow-[0_12px_36px_rgba(3,9,18,0.45)] hover:shadow-[0_20px_45px_rgba(5,135,202,0.18)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-[#E3F2FA] border border-[#0587CA]/20 flex items-center justify-center mb-5">
                {renderBenefitIcon(benefit.iconName)}
              </div>

              <h3 className="text-xl sm:text-2xl font-display font-bold text-[#10192B] tracking-tight leading-snug mb-2.5">
                {benefit.title}
              </h3>

              <p className="text-[#545C6B] text-sm sm:text-[15px] leading-relaxed font-sans">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}

export default CareerPerksSection;
