"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { PrimaryButton } from "@/components/ui/primary-button";
import { FooterSocial } from "@/components/layout/footer/footer-social";

export function BlogsBrandCtaSection() {
  return (
    <section className="relative w-full overflow-hidden bg-background">
      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full rounded-[24px] sm:rounded-[32px] overflow-hidden flex flex-col md:flex-row items-center justify-between p-8 sm:p-12 lg:p-16 gap-8 border border-[#5EC2F0]/22"
          style={{
            background:
              "linear-gradient(125deg, #132338 0%, #103A5E 50%, #0891A8 100%)",
          }}
        >
          <div className="relative z-10 w-full md:w-[62%] flex flex-col items-start">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white text-xs font-mono font-semibold mb-5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#4DC9A0]" />
              <span>ISO 9001 · ISO 27001 · CISA</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-display font-bold text-white tracking-tight leading-[1.15] mb-4">
              Need an Accountable Engineering &amp; Security Partner?
            </h2>

            <p className="text-slate-100/90 text-sm sm:text-base leading-relaxed mb-8 max-w-lg font-normal">
              ZIO TECH LIMITED helps organizations across Software/ITES,
              eCommerce, and Telecom build secure, resilient platforms with 24/7
              named support.
            </p>

            <PrimaryButton
              text="Book a Free Consultation"
              href="/#contact"
              variant="white"
              size="md"
              glow={false}
            />
          </div>

          <div className="relative z-10 w-full md:w-[34%] flex flex-col items-center justify-center p-6 rounded-2xl bg-[#07111F]/70 border border-[#5EC2F0]/20 text-center">
            <Image
              src="/zio/ziotech-logo-dark.svg"
              alt="ZIO TECH LIMITED"
              width={200}
              height={64}
              className="object-contain mb-4"
            />
            <p className="text-xs font-mono text-[#4DC9A0] uppercase tracking-[0.14em]">
              Technology Without Limits
            </p>
            <p className="text-xs text-slate-300 mt-2">
              99.9% Target SLA · 24/7 Monitoring
            </p>
          </div>
        </motion.div>

        <div className="flex items-center justify-center pt-10 pb-2">
          <FooterSocial />
        </div>
      </div>
    </section>
  );
}

export default BlogsBrandCtaSection;
