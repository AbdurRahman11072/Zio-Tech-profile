import React from "react";
import Image from "next/image";
import { ShieldCheck, Terminal } from "lucide-react";
import { feedbackChatMessages } from "@/data/team.data";

export function UnlimitedRevisionCard() {
  return (
    <div className="md:col-span-3 relative p-[1px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#0587CA]/45 via-[#103A5E]/14 to-[#103A5E]/8 dark:from-[#06B6D4]/75 dark:via-[#5EC2F0]/15 dark:to-white/[0.04] shadow-[0_12px_32px_rgba(16,58,94,0.08)] dark:shadow-sm flex flex-col">
      <div className="w-full h-full rounded-2xl overflow-hidden p-6 sm:p-7 relative flex flex-col justify-between min-h-[380px] md:min-h-[400px] bg-white dark:bg-[#0B1726]">
        <div className="absolute -bottom-12 -left-12 w-56 h-56 bg-[#0587CA]/10 dark:bg-[#0587CA]/15 blur-[60px] rounded-full pointer-events-none" />

        {/* Content Top */}
        <div className="relative z-10 mb-3.5">
          <div className="flex items-center gap-2 text-[#0F766E] dark:text-[#4DC9A0] text-xs font-mono mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>ENTERPRISE-GRADE SECURITY</span>
          </div>
          <h3 className="text-foreground text-xl sm:text-2xl font-display font-bold tracking-tight">
            Transparent Engineering
          </h3>
          <p className="text-primary-text text-xs sm:text-sm font-sans mt-1 leading-relaxed">
            No black boxes—direct collaboration with your assigned ZIO TECH
            engineers and security auditors at every milestone.
          </p>
        </div>

        {/* Live Engineering Channel Widget */}
        <div className="mt-4 -mr-6 sm:-mr-7 -mb-6 sm:-mb-7 bg-[#F4F8FC] dark:bg-[#0F1F33] border-t border-l border-[#103A5E]/12 dark:border-[#5EC2F0]/18 rounded-tl-2xl shadow-lg dark:shadow-2xl flex flex-col overflow-hidden">
          <div className="flex items-center justify-between bg-[#EAF2FA] dark:bg-[#081322] border-b border-[#103A5E]/10 dark:border-[#5EC2F0]/12 px-4 py-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#0369A1] dark:text-[#5EC2F0]">
              <Terminal className="w-3.5 h-3.5" />
              #prod-release-monitoring
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#0F766E] dark:text-[#4DC9A0]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E] dark:bg-[#4DC9A0] animate-pulse" />
              LIVE
            </span>
          </div>

          <div className="space-y-3 font-sans p-4">
            {feedbackChatMessages.map((msg, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="relative w-8 h-8 rounded-full overflow-hidden border border-[#103A5E]/18 dark:border-[#5EC2F0]/25 shrink-0 bg-[#E3EFFA] dark:bg-[#132338]">
                  <Image
                    src={msg.avatar}
                    alt={msg.name}
                    fill
                    sizes="32px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className="text-xs font-semibold text-foreground">
                      {msg.name}
                    </span>
                    <span className="text-[10px] font-mono text-[#64748B] dark:text-slate-400">
                      {msg.time}
                    </span>
                  </div>
                  <p className="text-xs text-[#475569] dark:text-slate-300 mt-0.5 leading-snug">
                    {msg.text}
                    {msg.mention && (
                      <span className="text-[#0369A1] dark:text-[#06B6D4] font-mono font-medium ml-1">
                        {msg.mention}
                      </span>
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default UnlimitedRevisionCard;
