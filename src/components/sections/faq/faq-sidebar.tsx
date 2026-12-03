"use client";

import React from "react";
import Link from "next/link";
import {
  HelpCircle,
  ArrowUpRight,
  Clock,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { contactDetails } from "@/data/footer.data";

export function FaqSidebar() {
  return (
    <aside className="lg:col-span-4 flex flex-col space-y-6 lg:sticky lg:top-28 self-start">
      <div
        className="w-full rounded-2xl p-6 sm:p-7 relative overflow-hidden shadow-[0_14px_38px_rgba(16,58,94,0.1)] dark:shadow-[0_15px_40px_rgba(3,9,18,0.65)]"
        style={{
          background:
            "linear-gradient(var(--card), var(--card)) padding-box, linear-gradient(135deg, rgba(6, 182, 212, 0.45) 0%, rgba(5, 135, 202, 0.15) 50%, rgba(77, 201, 160, 0.35) 100%) border-box",
          border: "1.5px solid transparent",
        }}
      >
        <div className="w-10 h-10 rounded-full bg-[#0587CA]/12 dark:bg-[#0587CA]/20 border border-[#0587CA]/25 dark:border-[#06B6D4]/35 flex items-center justify-center text-[#0587CA] dark:text-[#06B6D4] mb-4">
          <HelpCircle className="w-5 h-5" />
        </div>

        <h3 className="text-xl sm:text-2xl font-display font-bold text-foreground mb-2 tracking-tight">
          Need Technical Guidance?
        </h3>
        <p className="text-primary-text text-sm leading-relaxed mb-6 font-normal">
          Can&apos;t find the answer you need? Speak directly with ZIO TECH
          LIMITED&apos;s engineering team in Dhaka.
        </p>

        <div className="flex flex-col space-y-3">
          <Link
            href="/#contact"
            className="w-full inline-flex items-center justify-between px-4 py-3 rounded-xl bg-primary hover:bg-[#046BA3] shadow-[0_8px_22px_rgba(5,135,202,0.3)] dark:shadow-[0_0_24px_rgba(5,135,202,0.5)] text-white font-medium text-sm transition-all duration-200 group"
          >
            <span>Book a Free Consultation</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.5] group-hover:rotate-45 transition-transform" />
          </Link>

          <Link
            href={`https://wa.me/${contactDetails.whatsappRaw}?text=${encodeURIComponent(
              "Hi ZIO TECH LIMITED, I have a question from your Support Center."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-between px-4 py-3 rounded-xl bg-[#F4F8FC] hover:bg-[#E7F2FA] dark:bg-[#07111F] dark:hover:bg-[#132338] border border-[#103A5E]/15 dark:border-[#5EC2F0]/18 text-foreground font-medium text-sm transition-all duration-200 group"
          >
            <span>WhatsApp: {contactDetails.phone}</span>
            <ArrowUpRight className="w-4 h-4 text-[#0F766E] dark:text-[#4DC9A0] stroke-[2.5] group-hover:rotate-45 transition-transform" />
          </Link>

          <Link
            href={`mailto:${contactDetails.email}?subject=Technical%20Inquiry%20from%20FAQ`}
            className="w-full inline-flex items-center justify-between px-4 py-3 rounded-xl bg-[#F4F8FC] hover:bg-[#E7F2FA] dark:bg-[#07111F] dark:hover:bg-[#132338] border border-[#103A5E]/15 dark:border-[#5EC2F0]/18 text-foreground font-medium text-sm transition-all duration-200 group"
          >
            <span className="truncate">{contactDetails.email}</span>
            <ArrowUpRight className="w-4 h-4 text-[#0587CA] dark:text-[#06B6D4] stroke-[2.5] group-hover:rotate-45 transition-transform shrink-0" />
          </Link>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="bg-white dark:bg-[#0C1A29] border border-[#103A5E]/14 dark:border-[#5EC2F0]/16 rounded-2xl p-6 flex flex-col space-y-4 shadow-xs dark:shadow-none">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#0F766E]/10 dark:bg-[#4DC9A0]/12 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4 text-[#0F766E] dark:text-[#4DC9A0]" />
          </div>
          <div>
            <h4 className="text-foreground text-sm font-semibold">
              ISO 9001 · ISO 27001 · CISA
            </h4>
            <p className="text-xs text-primary-text">
              Enterprise security &amp; audit practices built into every sprint.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#0587CA]/10 dark:bg-[#06B6D4]/12 flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4 text-[#0369A1] dark:text-[#06B6D4]" />
          </div>
          <div>
            <h4 className="text-foreground text-sm font-semibold">
              24/7 Named Post-Launch Support
            </h4>
            <p className="text-xs text-primary-text">
              Accountable engineers monitoring &amp; patching after handover.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#0587CA]/12 dark:bg-[#0587CA]/15 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-4 h-4 text-[#0587CA] dark:text-[#5EC2F0]" />
          </div>
          <div>
            <h4 className="text-foreground text-sm font-semibold">
              99.9% Target Uptime SLA
            </h4>
            <p className="text-xs text-primary-text">
              Redundant cloud, telecom &amp; eCommerce architectures.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default FaqSidebar;
