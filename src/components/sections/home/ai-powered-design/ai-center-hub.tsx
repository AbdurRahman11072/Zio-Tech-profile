"use client";

import React from "react";
import { motion } from "framer-motion";
import { ZioLogo } from "@/components/ui/zio-logo";

interface AiCenterHubProps {
  hubRef: React.RefObject<HTMLDivElement | null>;
}

export function AiCenterHub({ hubRef }: AiCenterHubProps) {
  return (
    <div className="hidden lg:col-span-4 lg:flex items-center justify-center py-8 lg:py-0 z-30">
      <div ref={hubRef} className="relative flex items-center justify-center">
        {/* Outward Expanding Cyan Energy Ripple Ring */}
        <motion.div
          animate={{
            scale: [0.95, 1.48],
            opacity: [0.75, 0],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeOut",
            repeatDelay: 1.1,
          }}
          className="absolute inset-0 rounded-full border border-[#0587CA] dark:border-[#06B6D4] pointer-events-none"
        />

        {/* Soft Outer Ambient Cyan Glow */}
        <div className="absolute inset-0 rounded-full bg-[#0587CA]/18 dark:bg-[#0587CA]/30 blur-3xl pointer-events-none scale-150" />

        {/* Central Orb with ZIO TECH Symbol */}
        <motion.div
          animate={{
            scale: [1, 1.04, 1],
            boxShadow: [
              "0 0 34px rgba(5,135,202,0.28)",
              "0 0 64px rgba(6,182,212,0.5)",
              "0 0 34px rgba(5,135,202,0.28)",
            ],
          }}
          transition={{
            duration: 2.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative w-[154px] h-[154px] rounded-full bg-gradient-to-br from-white via-[#F1F8FE] to-[#DCEEFB] dark:from-[#132338] dark:via-[#0C1A29] dark:to-[#0587CA]/40 border-2 border-[#0587CA]/45 dark:border-[#06B6D4]/60 flex items-center justify-center p-6 select-none"
        >
          <ZioLogo
            variant="icon"
            alt="ZIO TECH LIMITED Core"
            width={110}
            height={110}
            className="w-full h-full object-contain drop-shadow-[0_4px_12px_rgba(5,135,202,0.25)] dark:drop-shadow-[0_4px_16px_rgba(6,182,212,0.4)]"
            priority
          />
        </motion.div>
      </div>
    </div>
  );
}

export default AiCenterHub;
