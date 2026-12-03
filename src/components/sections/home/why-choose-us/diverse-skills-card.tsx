import React from "react";
import Image from "next/image";
import { diverseTeamMembers, zioTechStackGrid } from "@/data/team.data";

export function DiverseSkillsCard() {
  return (
    <div className="md:col-span-5 relative p-[1px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#0587CA]/45 via-[#103A5E]/14 to-[#103A5E]/8 dark:from-[#06B6D4]/75 dark:via-[#5EC2F0]/15 dark:to-white/[0.04] shadow-[0_12px_32px_rgba(16,58,94,0.08)] dark:shadow-sm flex flex-col">
      <div className="w-full h-full rounded-2xl overflow-hidden relative min-h-[380px] md:min-h-[400px] bg-gradient-to-br from-white via-[#F9FCFF] to-[#EEF5FB] dark:from-[#132338] dark:via-[#0C1A29] dark:to-[#07111F]">
        <div className="absolute -bottom-16 -right-16 w-80 h-80 rounded-full bg-[#0587CA]/10 dark:bg-[#0587CA]/15 blur-[85px] pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 p-5 sm:p-6 relative z-10 h-full items-stretch">
          {/* Left Pane: Dedicated Engineering Team */}
          <div className="lg:col-span-6 relative p-[1px] bg-gradient-to-br from-[#103A5E]/15 to-[#103A5E]/6 dark:from-[#5EC2F0]/25 dark:to-white/5 rounded-xl overflow-hidden shadow-sm dark:shadow-2xl">
            <div className="w-full h-full bg-[#F4F8FC] dark:bg-[#081322] rounded-xl flex flex-col justify-center">
              <div className="px-5 pt-5 pb-2">
                <span className="text-[11px] font-mono text-[#0369A1] dark:text-[#06B6D4] uppercase tracking-wider">
                  Dedicated Squad
                </span>
                <h4 className="text-foreground text-lg sm:text-xl font-display font-semibold tracking-tight mt-0.5">
                  Extension of Your Team
                </h4>
              </div>

              <div className="font-sans flex flex-col">
                {diverseTeamMembers.map((member, i) => (
                  <div
                    key={`${member.name}-${i}`}
                    className={`px-4 py-3 flex items-center justify-between gap-2.5 ${
                      i > 0 ? "border-t border-[#103A5E]/10 dark:border-[#5EC2F0]/10" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative shrink-0 w-10 h-10 rounded-full overflow-hidden border border-[#103A5E]/20 dark:border-[#5EC2F0]/30 bg-[#E3EFFA] dark:bg-[#132338]">
                        <Image
                          src={member.avatar}
                          alt={member.name}
                          fill
                          sizes="40px"
                          className="object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-foreground leading-tight">
                          {member.name}
                        </p>
                        <p className="text-[11px] text-[#64748B] dark:text-slate-400 mt-0.5 leading-tight">
                          {member.role}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end shrink-0 gap-1">
                      <span className="text-[10px] px-2 py-0.5 rounded bg-white dark:bg-[#132338] text-[#0369A1] dark:text-[#5EC2F0] border border-[#103A5E]/12 dark:border-[#5EC2F0]/15 whitespace-nowrap font-mono">
                        {member.tags[0]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Pane: Production Tech Stack */}
          <div className="lg:col-span-6 flex flex-col justify-center py-1">
            <div>
              <span className="text-[11px] font-mono text-[#0F766E] dark:text-[#4DC9A0] uppercase tracking-wider">
                Modern Stack
              </span>
              <h3 className="text-foreground text-xl sm:text-2xl font-display font-bold tracking-tight mt-0.5">
                Production Stacks We Support
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 font-sans mt-2 leading-relaxed">
                Maintainable, cloud-native technologies backed by automated
                CI/CD pipelines and ISO 27001-aligned security controls.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5 mt-5">
              {zioTechStackGrid.map((tech) => (
                <div
                  key={tech.name}
                  className="rounded-xl bg-white dark:bg-[#081322] border border-[#103A5E]/12 dark:border-[#5EC2F0]/16 hover:border-[#0587CA]/45 dark:hover:border-[#06B6D4]/50 px-3 py-2.5 flex items-center justify-between gap-2 transition-all duration-200 hover:-translate-y-0.5 shadow-xs dark:shadow-none"
                >
                  <div className="min-w-0">
                    <span className="text-xs font-semibold text-foreground block leading-tight">
                      {tech.name}
                    </span>
                    <span className="text-[10px] font-mono text-[#64748B] dark:text-slate-400 block mt-0.5">
                      {tech.category}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#0369A1] dark:text-[#06B6D4] bg-[#EEF5FB] dark:bg-[#132338] px-1.5 py-0.5 rounded shrink-0">
                    {tech.short}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DiverseSkillsCard;
