import React from "react";
import type { AiFeatureCardItem } from "@/data/ai-features.data";

interface AiFeatureCardProps {
  card: AiFeatureCardItem;
  setRef: (el: HTMLDivElement | null) => void;
}

export function AiFeatureCard({ card, setRef }: AiFeatureCardProps) {
  const Icon = card.icon;

  return (
    <div
      ref={setRef}
      className="bg-white dark:bg-[#0C1A29] border border-[#103A5E]/12 dark:border-[#5EC2F0]/16 hover:border-[#0587CA]/45 dark:hover:border-[#06B6D4]/45 rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300 relative flex flex-col justify-center min-h-[160px] sm:min-h-[175px] shadow-[0_10px_28px_rgba(16,58,94,0.08)] dark:shadow-[0_12px_32px_rgba(3,9,18,0.5)]"
    >
      {/* Badge Icon */}
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0 shadow-[0_8px_20px_rgba(5,135,202,0.3)] dark:shadow-[0_0_20px_rgba(5,135,202,0.4)]"
        style={{ background: "linear-gradient(135deg, #0587CA, #06B6D4)" }}
      >
        <Icon className="w-5 h-5 stroke-[2]" />
      </div>

      {/* Title */}
      <h3 className="text-foreground font-display font-semibold text-lg sm:text-[19px] mt-4 mb-2 tracking-tight">
        {card.title}
      </h3>

      {/* Description */}
      <p className="text-primary-text text-xs sm:text-sm leading-relaxed font-sans font-normal">
        {card.description}
      </p>
    </div>
  );
}

export default AiFeatureCard;
