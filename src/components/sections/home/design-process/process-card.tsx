import React from "react";
import {
  Search,
  ShieldCheck,
  Code2,
  CheckCircle2,
  Rocket,
  Headphones,
} from "lucide-react";
import type { ProcessStep, ProcessIconKey } from "@/data/process.data";

interface ProcessCardProps {
  item: ProcessStep;
  index: number;
}

function getProcessIcon(key: ProcessIconKey) {
  switch (key) {
    case "search":
      return Search;
    case "shield":
      return ShieldCheck;
    case "code":
      return Code2;
    case "check":
      return CheckCircle2;
    case "rocket":
      return Rocket;
    case "headset":
      return Headphones;
  }
}

export function ProcessCard({ item, index }: ProcessCardProps) {
  const isFirst = index === 0;
  const Icon = getProcessIcon(item.iconKey);

  return (
    <div
      style={{ zIndex: index + 1 }}
      className={`process-card group ${
        isFirst
          ? "relative mx-auto md:mx-0"
          : "absolute top-0 left-0 right-0 mx-auto md:relative md:top-auto md:left-auto md:right-auto md:mx-0"
      } flex w-80 max-w-[calc(100vw-2.5rem)] min-h-[268px] md:min-h-[296px] shrink-0 flex-col items-start overflow-hidden rounded-2xl bg-white border border-[#103A5E]/12 dark:border-transparent px-6 py-6 md:px-7 md:py-7 text-left transition-shadow duration-300 will-change-transform shadow-[0_-6px_18px_-4px_rgba(16,58,94,0.14),0_12px_28px_-6px_rgba(16,58,94,0.16)] dark:shadow-[0_-8px_20px_-4px_rgba(3,9,18,0.25),0_14px_28px_-6px_rgba(3,9,18,0.22)] md:shadow-[-16px_0_32px_-10px_rgba(16,58,94,0.16),-20px_0_40px_-14px_rgba(16,58,94,0.18)] dark:md:shadow-[-16px_0_35px_-10px_rgba(3,9,18,0.22),-22px_0_48px_-14px_rgba(3,9,18,0.42)] hover:shadow-[-20px_0_42px_rgba(5,135,202,0.22),0_28px_56px_rgba(16,58,94,0.22)] dark:hover:shadow-[-20px_0_42px_rgba(5,135,202,0.22),0_28px_56px_rgba(3,9,18,0.45)] after:absolute after:-bottom-16 after:-left-16 after:-z-10 after:h-48 after:w-48 after:rounded-full after:bg-[#06B6D4] after:opacity-0 after:blur-3xl after:transition-all after:duration-500 hover:after:opacity-45 hover:after:scale-110`}
    >
      <div className="relative z-10 w-full flex flex-col items-start">
        {/* Icon Box */}
        <div className="mb-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E3F2FA] text-[#0587CA] border border-[#0587CA]/20 shadow-xs">
            <Icon className="w-5 h-5 stroke-[2]" />
          </div>
        </div>

        {/* Step Badge Pill */}
        <span className="mb-2.5 font-mono inline-block rounded-full bg-[#F2F6FA] px-3 py-0.5 text-xs font-semibold text-[#103A5E] border border-[#103A5E]/10">
          {item.step}
        </span>

        {/* Title */}
        <h3 className="mb-2.5 font-display text-xl md:text-[22px] font-bold tracking-tight text-[#10192B] leading-snug">
          {item.title}
        </h3>

        {/* Description */}
        <p className="text-sm leading-relaxed font-sans text-[#545C6B]">
          {item.description}
        </p>
      </div>
    </div>
  );
}

export default ProcessCard;
