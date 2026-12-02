import React from "react";
import { Zap, CheckCircle2 } from "lucide-react";

export function FlexiblePlansCard() {
  return (
    <div className="md:col-span-3 relative p-[1px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#06B6D4]/75 via-[#5EC2F0]/15 to-white/[0.04] shadow-sm flex flex-col">
      <div className="w-full h-full rounded-2xl overflow-hidden p-6 sm:p-7 relative flex flex-col justify-between min-h-[380px] md:min-h-[400px] bg-gradient-to-br from-[#132338] via-[#0C1A29] to-[#081322]">
        <div className="absolute -bottom-14 -right-14 w-64 h-64 rounded-full bg-[#06B6D4]/20 blur-[75px] pointer-events-none" />

        <div className="relative z-10">
          <div className="w-10 h-10 rounded-xl bg-[#0587CA]/20 border border-[#06B6D4]/35 flex items-center justify-center text-[#06B6D4] mb-4">
            <Zap className="w-5 h-5" />
          </div>
          <h3 className="text-white text-xl sm:text-2xl font-display font-bold tracking-tight">
            Fast Turnaround &amp; Agility
          </h3>
          <p className="text-primary-text text-xs sm:text-sm font-sans mt-1.5 leading-relaxed">
            Short delivery cycles and working demos over long specs—you see real
            progress every sprint, not just at the end.
          </p>

          <div className="flex flex-wrap items-center gap-2 mt-5">
            {["Weekly Demos", "CI/CD Pipelines", "Agile Sprints"].map((pill) => (
              <span
                key={pill}
                className="bg-[#07111F] border border-[#5EC2F0]/20 text-[#5EC2F0] rounded-full py-1 px-3 text-xs font-mono"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>

        {/* Sprint Velocity Mini-Card */}
        <div className="relative z-10 mt-6 rounded-xl bg-[#07111F]/90 border border-[#5EC2F0]/15 p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-300">Release Cadence</span>
            <span className="text-[#4DC9A0] font-semibold">35% Faster</span>
          </div>
          <div className="w-full h-2 rounded-full bg-[#132338] overflow-hidden">
            <div className="h-full w-[86%] rounded-full bg-gradient-to-r from-[#0587CA] via-[#06B6D4] to-[#4DC9A0]" />
          </div>
          <div className="flex items-center gap-2 text-[11px] text-slate-400">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#4DC9A0]" />
            <span>Automated QA &amp; security checks on every merge</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FlexiblePlansCard;
