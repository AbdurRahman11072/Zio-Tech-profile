"use client";

import { useState } from "react";
import { Review } from "@/services/review.service";
import { ZioLogo } from "@/components/ui/zio-logo";

interface TestimonialCardProps {
  item: Review;
  onPlayVideo?: (url: string) => void;
}

export function TestimonialCard({ item }: TestimonialCardProps) {
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(
    null
  );

  const rating = Math.min(Math.max(item.rating || 5, 1), 5);
  const stats =
    item.stats && item.stats.length > 0
      ? item.stats
      : [
          { value: "99.9%", label: "Platform Uptime SLA" },
          { value: "24/7", label: "Named Engineering Support" },
        ];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseLeave = () => {
    setMousePos(null);
  };

  const initials =
    item.client?.initials || item.client?.name?.charAt(0)?.toUpperCase() || "Z";

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full rounded-2xl sm:rounded-3xl bg-white dark:bg-[#0C1A29] border border-[#103A5E]/14 dark:border-[#5EC2F0]/18 p-6 sm:p-9 md:p-11 shadow-[0_20px_50px_rgba(16,58,94,0.14)] dark:shadow-[0_24px_60px_rgba(3,9,18,0.85)] overflow-hidden transition-all duration-300 group"
    >
      {/* Interactive Cyan Spotlight Glow on Cursor Hover */}
      {mousePos && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-100 z-0"
          style={{
            background: `radial-gradient(640px circle at ${mousePos.x}px ${mousePos.y}px, rgba(6, 182, 212, 0.11), transparent 45%)`,
          }}
        />
      )}

      {/* Top Header Row */}
      <div className="relative z-10 flex items-center justify-between gap-4 flex-wrap sm:flex-nowrap">
        {/* Left: Client Monogram, Name & Sector */}
        <div className="flex items-center gap-3.5 sm:gap-4">
          <div
            className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden ring-2 ring-[#0587CA]/25 dark:ring-[#5EC2F0]/30 shrink-0 flex items-center justify-center font-display font-bold text-xl text-white shadow-lg"
            style={{
              background: "linear-gradient(160deg, #132338 0%, #0891A8 100%)",
            }}
          >
            {initials}
          </div>

          <div className="flex flex-col text-left">
            <h4 className="text-foreground font-display font-semibold text-lg md:text-xl tracking-tight">
              {item.client?.name || "Enterprise Client"}
            </h4>
            <p className="text-[#0369A1] dark:text-[#5EC2F0] text-xs sm:text-sm font-normal mt-0.5">
              {item.client?.role || "Verified Client"}
            </p>
          </div>
        </div>

        {/* Right: ZIO TECH Emblem + 5 Gold Stars */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="relative shrink-0 flex items-center justify-center">
            <div className="absolute -inset-2 bg-[#06B6D4]/20 dark:bg-[#06B6D4]/30 rounded-full blur-lg pointer-events-none" />
            <div className="relative w-10 h-10 rounded-full bg-[#EEF5FB] dark:bg-[#132338] border border-[#0587CA]/35 dark:border-[#06B6D4]/45 flex items-center justify-center p-2">
              <ZioLogo
                variant="icon"
                alt="ZIO TECH"
                width={28}
                height={28}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div className="flex flex-col text-left">
            <span className="text-[11px] sm:text-xs font-mono text-[#0F766E] dark:text-[#4DC9A0] tracking-tight">
              {item.satisfactionRate || "100% Rated on Clutch"}
            </span>
            <div className="flex items-center gap-0.5 mt-0.5 text-[#F5A623]">
              {[...Array(rating)].map((_, i) => (
                <svg
                  key={i}
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#F5A623]"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Middle Quote */}
      <p className="relative z-10 mt-6 mb-7 md:mt-8 md:mb-9 text-[#1E293B] dark:text-slate-100 font-normal text-base sm:text-lg md:text-xl leading-[1.65] tracking-[-0.01em] text-left">
        {item.reviewText}
      </p>

      {/* Bottom Outcome Metrics Row */}
      <div className="relative z-10 flex items-center gap-10 sm:gap-16 pt-5 border-t border-[#103A5E]/10 dark:border-[#5EC2F0]/12">
        {stats.map((stat, sIdx) => (
          <div key={sIdx} className="flex flex-col text-left">
            <span className="text-xl md:text-2xl lg:text-3xl font-display font-bold zio-gradient-text tracking-tight">
              {stat.value}
            </span>
            <span className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 font-normal mt-1">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
