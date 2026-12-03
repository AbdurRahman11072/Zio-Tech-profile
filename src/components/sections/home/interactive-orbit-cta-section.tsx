"use client";

import { useRef } from "react";
import { motion, useMotionValue } from "framer-motion";
import { PrimaryButton } from "@/components/ui/primary-button";
import { JELLY_ICONS } from "@/data/orbit-icons.data";
import { JellyIconItem } from "./cta/jelly-icon-item";

export const ORBIT_DASH_SIZE = 12;
export const ORBIT_DASH_GAP = 10;

export function InteractiveOrbitCtaSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(99999);
  const mouseY = useMotionValue(99999);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);

    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(99999);
    mouseY.set(99999);
  };

  return (
    <section
      id="cta"
      className="relative w-full overflow-hidden border-y border-[#5EC2F0]/15"
      style={{
        background:
          "linear-gradient(115deg, #060D17 0%, #132338 35%, #1E1B4B 68%, #0891A8 100%)",
      }}
    >
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full h-[500px] sm:h-[560px] md:h-[600px] flex items-center justify-center overflow-hidden cursor-default"
      >
        {/* Ambient Cyan & Indigo Radial Depth */}
        <div className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_620px_400px_at_50%_50%,rgba(6,182,212,0.22)_0%,rgba(5,135,202,0.08)_50%,transparent_80%)]" />

        {/* Concentric Dashed Orbit Rings & Tech Nodes */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1300px] h-[1300px] flex items-center justify-center pointer-events-none z-10 scale-[0.38] sm:scale-[0.65] md:scale-[0.88] lg:scale-100 origin-center transition-transform duration-500">
          <svg
            className="absolute pointer-events-none"
            style={{ width: "900px", height: "900px" }}
            viewBox="0 0 900 900"
          >
            <circle
              cx="450"
              cy="450"
              r="449"
              fill="none"
              stroke="rgba(94, 194, 240, 0.25)"
              strokeWidth="1.5"
              strokeDasharray={`${ORBIT_DASH_SIZE} ${ORBIT_DASH_GAP}`}
            />
          </svg>
          <svg
            className="absolute pointer-events-none"
            style={{ width: "1100px", height: "1100px" }}
            viewBox="0 0 1100 1100"
          >
            <circle
              cx="550"
              cy="550"
              r="549"
              fill="none"
              stroke="rgba(94, 194, 240, 0.2)"
              strokeWidth="1.5"
              strokeDasharray={`${ORBIT_DASH_SIZE} ${ORBIT_DASH_GAP}`}
            />
          </svg>
          <svg
            className="absolute pointer-events-none"
            style={{ width: "1300px", height: "1300px" }}
            viewBox="0 0 1300 1300"
          >
            <circle
              cx="650"
              cy="650"
              r="649"
              fill="none"
              stroke="rgba(77, 201, 160, 0.16)"
              strokeWidth="1.5"
              strokeDasharray={`${ORBIT_DASH_SIZE} ${ORBIT_DASH_GAP}`}
            />
          </svg>

          <div className="absolute inset-0 pointer-events-none">
            {JELLY_ICONS.map((icon) => (
              <JellyIconItem
                key={icon.name}
                icon={icon}
                mouseX={mouseX}
                mouseY={mouseY}
              />
            ))}
          </div>
        </div>

        {/* Center Stationary CTA Content */}
        <div className="relative z-20 max-w-2xl mx-auto px-5 sm:px-6 text-center pointer-events-auto flex flex-col items-center">
          <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#4DC9A0] mb-3">
            ZIO TECH LIMITED · Technology Without Limits
          </span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-bold text-white text-[26px] sm:text-4xl md:text-5xl text-center leading-[1.18] tracking-tight max-w-xl mx-auto text-balance"
          >
            Ready to build something{" "}
            <span className="font-serif italic font-normal text-[#5EC2F0]">
              reliable?
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-slate-200/90 text-sm sm:text-base text-center max-w-md mx-auto mt-4 leading-relaxed font-normal text-balance"
          >
            Tell us what you&apos;re working on—we&apos;ll respond with concrete
            next steps, architecture options, and timeline, not a sales pitch.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-3.5"
          >
            <PrimaryButton
              text="Book a Free Consultation"
              href="/#contact"
              variant="white"
              size="md"
              glow={false}
            />
            <PrimaryButton
              text="View Our Services"
              href="/#services"
              variant="outline"
              size="md"
              glow={false}
              className="!bg-transparent hover:!bg-white/10 !text-white !border-[#5EC2F0]/35"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default InteractiveOrbitCtaSection;
