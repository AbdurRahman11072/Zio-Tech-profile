"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Star,
  ShieldCheck,
  Award,
  Code2,
  Cloud,
  Database,
  Container,
  Lock,
  CreditCard,
  Activity,
  Cpu,
  Terminal,
} from "lucide-react";
import { ZioLogo } from "@/components/ui/zio-logo";

const TRUST_TILES = [
  { name: "ISO 9001", sub: "Quality Mgmt", icon: ShieldCheck, accent: "text-[#0F766E] dark:text-[#4DC9A0]" },
  { name: "ISO 27001", sub: "Info Security", icon: Lock, accent: "text-[#0F766E] dark:text-[#4DC9A0]" },
  { name: "CISA", sub: "IT Audit Std", icon: Award, accent: "text-[#0F766E] dark:text-[#4DC9A0]" },
  { name: "Node.js", sub: "Backend APIs", icon: Terminal, accent: "text-[#0369A1] dark:text-[#06B6D4]" },
  { name: "React / Next", sub: "Modern Web", icon: Code2, accent: "text-[#0369A1] dark:text-[#06B6D4]" },
  { name: "AWS Cloud", sub: "Infrastructure", icon: Cloud, accent: "text-[#0587CA] dark:text-[#5EC2F0]" },
  { name: "MySQL", sub: "Relational DB", icon: Database, accent: "text-[#0587CA] dark:text-[#5EC2F0]" },
  { name: "Docker", sub: "Containers", icon: Container, accent: "text-[#0587CA] dark:text-[#0587CA]" },
  { name: "TypeScript", sub: "Strict Types", icon: Cpu, accent: "text-[#0369A1] dark:text-[#5EC2F0]" },
  { name: "SSLCommerz", sub: "Card Gateway", icon: CreditCard, accent: "text-[#0F766E] dark:text-[#4DC9A0]" },
  { name: "bKash / Nagad", sub: "Mobile Pay", icon: CreditCard, accent: "text-[#0F766E] dark:text-[#4DC9A0]" },
  { name: "24/7 NOC", sub: "99.9% SLA", icon: Activity, accent: "text-[#0369A1] dark:text-[#06B6D4]" },
];

export function PartnerLogosSection() {
  return (
    <div id="certifications" className="lg:px-10">
      {/* Top Flex Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-4">
        {/* Left Side: Verified Reach */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl"
        >
          <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#0369A1] dark:text-[#06B6D4] block mb-2">
            [ Recognized Engineering &amp; Compliance ]
          </span>
          <h2 className="text-header-text font-display font-semibold text-xl md:text-2xl leading-[1.35] tracking-tight">
            Shipping For 40+ Clients Worldwide
            <br />
            <span className="text-primary-text font-normal">
              &amp; Delivering Across 13+ Enterprise Sectors.
            </span>
          </h2>
        </motion.div>

        {/* Right Side: Clutch & Industry Recognition Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-4 px-5 py-3.5 rounded-2xl bg-white dark:bg-[#0E1C2E] border border-[#103A5E]/14 dark:border-[#5EC2F0]/18 shadow-[0_8px_24px_rgba(16,58,94,0.06)] dark:shadow-none w-fit"
        >
          <div className="w-11 h-11 rounded-xl bg-[#EEF4F9] dark:bg-[#132338] border border-[#103A5E]/12 dark:border-[#5EC2F0]/20 flex items-center justify-center p-2 shrink-0">
            <ZioLogo
              variant="icon"
              alt="ZIO TECH"
              width={32}
              height={32}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xs sm:text-sm text-foreground font-semibold tracking-tight">
              100% Rated on Clutch · 10+ Awards
            </span>
            <div className="flex items-center gap-1 mt-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 fill-[#F5A623] text-[#F5A623]"
                />
              ))}
              <span className="text-[11px] font-mono text-[#0F766E] dark:text-[#4DC9A0] ml-1.5">
                50+ Global Clients
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Certifications & Production Tech Stack Grid */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5"
      >
        {TRUST_TILES.map((tile) => {
          const Icon = tile.icon;
          return (
            <div
              key={tile.name}
              className="group rounded-xl bg-white dark:bg-[#0C1A29]/90 hover:bg-[#F1F7FC] dark:hover:bg-[#132338] border border-[#103A5E]/12 dark:border-[#5EC2F0]/12 hover:border-[#0587CA]/40 dark:hover:border-[#06B6D4]/40 px-4 py-3.5 flex items-center gap-3 transition-all duration-200 shadow-xs dark:shadow-none"
            >
              <Icon className={`w-4.5 h-4.5 shrink-0 ${tile.accent}`} />
              <div className="min-w-0">
                <p className="text-sm font-display font-semibold text-foreground truncate">
                  {tile.name}
                </p>
                <p className="text-[11px] font-mono text-[#64748B] dark:text-slate-400 truncate">
                  {tile.sub}
                </p>
              </div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

export default PartnerLogosSection;
