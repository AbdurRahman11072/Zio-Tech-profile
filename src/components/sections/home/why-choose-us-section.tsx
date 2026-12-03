"use client";

import React from "react";
import { motion } from "framer-motion";
import { FlexiblePlansCard } from "./why-choose-us/flexible-plans-card";
import { BrandShowcaseCard } from "./why-choose-us/brand-showcase-card";
import { UnlimitedRevisionCard } from "./why-choose-us/unlimited-revision-card";
import { LifetimeSupportCard } from "./why-choose-us/lifetime-support-card";
import { DiverseSkillsCard } from "./why-choose-us/diverse-skills-card";

export function WhyChooseUsSection() {
  return (
    <div id="why-choose-us" className="w-full flex flex-col items-center">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center text-center mb-12 md:mb-16"
      >
        <span className="text-[#0369A1] dark:text-[#06B6D4] font-mono text-sm sm:text-base uppercase tracking-[0.14em] mb-3">
          [ Why ZIO TECH? ]
        </span>
        <h2 className="text-3xl md:text-4xl lg:text-[42px] font-display text-foreground tracking-tight leading-[1.15] text-center">
          <span className="font-bold">What Working With Us </span>
          <span className="italic font-serif font-normal text-[#0587CA] dark:text-[#5EC2F0]">
            Actually Looks Like.
          </span>
        </h2>
        <p className="text-primary-text text-sm sm:text-base max-w-2xl mt-3">
          No black boxes, no disappearing after launch—just an accountable
          engineering team that ships and stays by your side.
        </p>
      </motion.div>

      {/* Bento Grid: 8-Column Layout */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 md:grid-cols-8 gap-6 items-stretch w-full"
      >
        <FlexiblePlansCard />
        <BrandShowcaseCard />
        <UnlimitedRevisionCard />
        <LifetimeSupportCard />
        <DiverseSkillsCard />
      </motion.div>
    </div>
  );
}

export default WhyChooseUsSection;
