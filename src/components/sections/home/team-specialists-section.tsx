"use client";

import React from "react";
import { motion } from "framer-motion";
import { DEFAULT_SPECIALISTS } from "@/data/specialists.data";
import { SpecialistCard } from "./team/specialist-card";

export function TeamSpecialistsSection() {
  return (
    <div id="team" className="w-full lg:px-10 overflow-x-clip">
      {/* Section Header */}
      <motion.div
        id="specialist"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto"
      >
        <span className="text-[#0369A1] dark:text-[#06B6D4] font-mono text-sm sm:text-base uppercase tracking-[0.14em] mb-3 block">
          [ Our Team ]
        </span>
        <h2 className="font-display font-bold text-foreground text-3xl md:text-4xl lg:text-[42px] text-center tracking-tight">
          Meet the People Behind{" "}
          <span className="font-serif italic font-normal text-[#0587CA] dark:text-[#5EC2F0]">
            ZIO TECH.
          </span>
        </h2>
        <p className="text-primary-text text-sm sm:text-base mt-3 max-w-xl mx-auto">
          Direct collaboration with senior leadership and engineers based in
          Mohakhali DOHS, Dhaka—accountable from architecture to 24/7 support.
        </p>
      </motion.div>

      {/* Specialist Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 w-full">
        {DEFAULT_SPECIALISTS.map((specialist, idx) => (
          <SpecialistCard
            key={specialist.id}
            specialist={specialist}
            index={idx}
          />
        ))}
      </div>
    </div>
  );
}

export default TeamSpecialistsSection;
