"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import { PrimaryButton } from "@/components/ui/primary-button";
import { FooterSocial } from "@/components/layout/footer/footer-social";
import { ZioLogo } from "@/components/ui/zio-logo";
import { CAREER_OPENINGS } from "@/data/career.data";
import { contactDetails } from "@/data/footer.data";

export function CareerJoinTeamSection() {
  return (
    <section className="relative w-full overflow-hidden bg-background">
      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full rounded-[24px] sm:rounded-[32px] overflow-hidden flex flex-col lg:flex-row items-stretch justify-between p-7 sm:p-10 md:p-12 lg:p-14 gap-10 border border-[#5EC2F0]/22"
          style={{
            background:
              "linear-gradient(125deg, #132338 0%, #103A5E 48%, #0891A8 100%)",
          }}
        >
          {/* Left Copy & CTA */}
          <div className="relative z-10 w-full lg:w-[52%] flex flex-col items-start justify-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs font-mono font-semibold mb-5">
              <Briefcase className="w-3.5 h-3.5 text-[#4DC9A0]" />
              <span>Talent Pool · Mohakhali DOHS, Dhaka</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-display font-bold text-white tracking-tight leading-[1.15] mb-4">
              Want to Build Reliable Systems With ZIO TECH?
            </h2>

            <p className="text-slate-100/90 text-sm sm:text-base leading-relaxed mb-8 max-w-lg font-normal">
              We&apos;re always glad to meet strong Node.js, React, Cloud/DevOps,
              and Cybersecurity engineers. Share your CV and GitHub/portfolio
              directly with our team.
            </p>

            <PrimaryButton
              text="Send Your CV to ZIO TECH"
              href={`mailto:${contactDetails.email}?subject=Engineering%20Application%20-%20ZIO%20TECH%20LIMITED`}
              variant="white"
              size="md"
              glow={false}
            />
          </div>

          {/* Right: Talent Pool Roles Card */}
          <div className="relative z-10 w-full lg:w-[46%] flex flex-col justify-center gap-3.5">
            {CAREER_OPENINGS.map((role) => (
              <a
                key={role.id}
                href={`mailto:${contactDetails.email}?subject=${encodeURIComponent(
                  `Application: ${role.title}`
                )}`}
                className="rounded-2xl bg-[#07111F]/80 hover:bg-[#07111F] border border-[#5EC2F0]/20 hover:border-[#4DC9A0]/50 p-4 sm:p-5 transition-all group"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-white font-display font-semibold text-base group-hover:text-[#5EC2F0] transition-colors">
                    {role.title}
                  </h3>
                  <span className="text-[11px] font-mono text-[#4DC9A0] shrink-0">
                    {role.experience}
                  </span>
                </div>
                <div className="flex items-center gap-3 mt-2 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#06B6D4]" />
                    {role.location}
                  </span>
                  <span>·</span>
                  <span>{role.type}</span>
                </div>
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col items-center text-center mt-12 mb-6"
        >
          <ZioLogo
            variant="full"
            alt="ZIO TECH LIMITED"
            width={160}
            height={50}
            className="mb-4 opacity-90 object-contain"
          />
          <p className="text-primary-text text-sm sm:text-base max-w-2xl leading-relaxed mb-6">
            Technology Without Limits — Empowering organizations with end-to-end
            IT audit, advisory, security, custom engineering, and managed
            services.
          </p>
          <FooterSocial />
        </motion.div>
      </div>
    </section>
  );
}

export default CareerJoinTeamSection;
