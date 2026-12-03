import React from "react";
import { ShieldCheck } from "lucide-react";
import { ZioLogo } from "@/components/ui/zio-logo";

export function BrandShowcaseCard() {
  return (
    <div className="md:col-span-2 relative p-[1px] rounded-2xl overflow-hidden bg-gradient-to-b from-[#0587CA]/50 via-[#06B6D4]/25 to-[#0F766E]/40 dark:from-[#0587CA]/75 dark:via-[#06B6D4]/30 dark:to-[#4DC9A0]/50 shadow-[0_12px_32px_rgba(16,58,94,0.08)] dark:shadow-sm flex flex-col min-h-[340px] md:min-h-[400px]">
      <div className="w-full h-full rounded-2xl overflow-hidden relative flex flex-col items-center justify-between text-center p-6 bg-gradient-to-b from-white via-[#F6FAFE] to-[#EAF3FB] dark:from-[#132338] dark:via-[#0C1A29] dark:to-[#07111F]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-52 rounded-full bg-[#06B6D4]/12 dark:bg-[#06B6D4]/20 blur-[70px] pointer-events-none" />

        <span className="relative z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0F766E]/10 dark:bg-[#4DC9A0]/12 border border-[#0F766E]/25 dark:border-[#4DC9A0]/30 text-[#0F766E] dark:text-[#4DC9A0] font-mono text-[11px] font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          VERIFIED STANDARDS
        </span>

        <div className="relative z-10 flex flex-col items-center my-4">
          <div className="w-24 h-24 rounded-3xl bg-white dark:bg-[#07111F] border border-[#103A5E]/15 dark:border-[#5EC2F0]/25 flex items-center justify-center p-4 shadow-[0_10px_28px_rgba(5,135,202,0.16)] dark:shadow-[0_0_35px_rgba(6,182,212,0.3)] mb-4">
            <ZioLogo
              variant="icon"
              alt="ZIO TECH LIMITED Emblem"
              width={72}
              height={72}
              className="w-full h-full object-contain"
            />
          </div>
          <p className="text-foreground font-display font-bold text-lg tracking-tight">
            ZIO TECH LIMITED
          </p>
          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#0369A1] dark:text-[#5EC2F0] mt-1">
            Technology Without Limits
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap justify-center gap-1.5 w-full">
          {["ISO 9001", "ISO 27001", "CISA"].map((badge) => (
            <span
              key={badge}
              className="px-2.5 py-1 rounded-md bg-white dark:bg-[#0E1C2E] border border-[#103A5E]/14 dark:border-[#5EC2F0]/20 text-[11px] font-mono text-[#1E293B] dark:text-slate-200 font-semibold"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BrandShowcaseCard;
