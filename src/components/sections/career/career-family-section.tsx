"use client";

import React from "react";
import { motion } from "framer-motion";
import { LEADERSHIP_TEAM, STUDIO_TEAM_MEMBERS } from "@/data/career.data";
import { FounderMember, CareerTeamMember } from "@/types/career.types";
import { FounderCard } from "./founder-card";
import { CareerMemberCard } from "./career-member-card";
import { SectionContainer } from "@/components/ui/section-container";

interface CareerFamilySectionProps {
  initialLeadership?: FounderMember[];
  initialTeam?: CareerTeamMember[];
}

export function CareerFamilySection({
  initialLeadership = LEADERSHIP_TEAM,
  initialTeam = STUDIO_TEAM_MEMBERS,
}: CareerFamilySectionProps) {
  return (
    <section className="relative w-full pt-32 lg:pt-40 overflow-hidden">
      {/* ZIO TECH Navy + Cyan Atmospheric Backdrop */}
      <div className="absolute top-0 inset-x-0 w-full h-[640px] pointer-events-none z-0 overflow-hidden select-none">
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[820px] h-[360px] bg-[#06B6D4]/12 dark:bg-[#06B6D4]/16 rounded-full blur-[140px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#EAF2FA]/60 via-[#F7FAFC]/80 to-[#F7FAFC] dark:from-[#081322]/40 dark:via-[#060D17]/80 dark:to-[#060D17]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
        >
          <span className="text-[#0369A1] dark:text-[#06B6D4] font-mono text-xs sm:text-sm uppercase tracking-[0.14em] mb-3 inline-block">
            [ Careers at ZIO TECH LIMITED ]
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-[60px] text-foreground font-display font-bold tracking-tight leading-[1.14]">
            Build the Future{" "}
            <span className="font-serif italic font-normal text-[#0587CA] dark:text-[#5EC2F0]">
              With Us
            </span>
          </h1>
          <p className="text-primary-text text-sm sm:text-base max-w-xl mx-auto mt-4">
            Meet the engineers and leadership driving custom software, telecom
            systems, and ISO 27001-aligned security at ZIO TECH LIMITED.
          </p>
        </motion.div>

        {initialLeadership.length > 0 && (
          <div className="mx-auto max-w-[380px] grid grid-cols-1 gap-6 mb-12 sm:mb-16">
            {initialLeadership.map((founder, idx) => (
              <FounderCard key={founder.id} member={founder} index={idx} />
            ))}
          </div>
        )}
      </div>

      <SectionContainer
        showTopBorder={false}
        showBottomBorder={false}
        crossMarkers={false}
        noPadding={true}
      >
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 pb-20 md:pb-28">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {initialTeam.map((member, idx) => (
              <CareerMemberCard key={member.id} member={member} index={idx} />
            ))}
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}

export default CareerFamilySection;
