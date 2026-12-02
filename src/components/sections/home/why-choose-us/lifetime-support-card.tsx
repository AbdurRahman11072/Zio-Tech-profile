import React from "react";
import { Check, Headphones } from "lucide-react";

export function LifetimeSupportCard() {
  const supportFeatures = [
    "24/7 Infrastructure Monitoring",
    "Proactive Security Patching",
    "Named Post-Launch Support Team",
  ];

  return (
    <div className="md:col-span-3 relative p-[1px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#06B6D4]/75 via-[#5EC2F0]/15 to-white/[0.04] shadow-sm flex flex-col">
      <div className="w-full h-full rounded-2xl overflow-hidden p-6 sm:p-7 relative flex flex-col justify-between min-h-[380px] md:min-h-[400px] bg-[#0C1A29]">
        <div className="mb-4">
          <div className="w-10 h-10 rounded-xl bg-[#4DC9A0]/15 border border-[#4DC9A0]/30 flex items-center justify-center text-[#4DC9A0] mb-4">
            <Headphones className="w-5 h-5" />
          </div>
          <h3 className="text-white text-xl sm:text-2xl font-display font-bold tracking-tight">
            Dedicated 24/7 Support
          </h3>
          <p className="text-primary-text text-xs sm:text-sm mt-1.5 leading-relaxed">
            A named team you can reach after launch—monitoring, patching, and
            accountability that never ends at handover.
          </p>
        </div>

        <div className="bg-[#07111F] border border-[#5EC2F0]/16 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xl">
          <div className="flex items-center justify-between pb-2.5 border-b border-[#5EC2F0]/12">
            <span className="text-xs font-mono text-slate-300">
              SLA STATUS // DHAKA NOC
            </span>
            <span className="text-xs font-mono font-semibold text-[#4DC9A0]">
              99.9% UPTIME
            </span>
          </div>

          <div className="space-y-2.5">
            {supportFeatures.map((feat) => (
              <div
                key={feat}
                className="bg-[#0D1E33] border border-[#5EC2F0]/10 rounded-lg px-4 py-3 flex items-center gap-3"
              >
                <div className="w-5 h-5 rounded-[5px] bg-[#4DC9A0]/15 border border-[#4DC9A0]/55 flex items-center justify-center text-[#4DC9A0] shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-slate-200 font-sans">
                  {feat}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LifetimeSupportCard;
