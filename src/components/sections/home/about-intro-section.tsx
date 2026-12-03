"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AboutStats } from "./about/about-stats";
import { type StatsData } from "@/services/stats.service";

gsap.registerPlugin(ScrollTrigger);

const fullText =
  "ZIO TECH LIMITED is an engineering partner—not a staffing agency. Since 2019, we have built and scaled dedicated software teams, resilient cloud infrastructure, eCommerce platforms, and ISO 27001-aligned security systems for organizations across Bangladesh and worldwide. From custom software and API authentication to carrier-grade telecom OSS/BSS, our engineers work as an accountable extension of your business from first commit to 24/7 production support.";

const characters = Array.from(fullText);

interface AboutIntroSectionProps {
  initialStats?: StatsData | null;
}

export function AboutIntroSection({ initialStats }: AboutIntroSectionProps = {}) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLParagraphElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);
  const maxProgressRef = useRef(0);
  const [revealedProgress, setRevealedProgress] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      maxProgressRef.current = 1;
      setRevealedProgress(1);
      return;
    }

    if (sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.top <= 150 && window.scrollY > 300) {
        maxProgressRef.current = 1;
        setRevealedProgress(1);
        return;
      }
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 140px",
          end: "+=480",
          pin: true,
          pinSpacing: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          once: true,
          onUpdate: (self) => {
            if (self.progress > maxProgressRef.current) {
              maxProgressRef.current = self.progress;
              setRevealedProgress(self.progress);
            }
          },
        });
      });

      mm.add("(max-width: 767px)", () => {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 100px",
          end: "+=340",
          pin: true,
          pinSpacing: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          once: true,
          onUpdate: (self) => {
            if (self.progress > maxProgressRef.current) {
              maxProgressRef.current = self.progress;
              setRevealedProgress(self.progress);
            }
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="about" ref={sectionRef} className="w-full bg-background flex justify-center">
      <div className="w-full lg:px-10 flex flex-col items-start">
        <h2 className="text-[#0369A1] dark:text-[#06B6D4] text-sm sm:text-base font-mono uppercase tracking-[0.14em] mb-6">
          [ who_we_are.md — About ZIO TECH LIMITED ]
        </h2>

        <p
          ref={textRef}
          className="text-xl sm:text-2xl md:text-3xl lg:text-[31px] tracking-[-0.02em] text-left leading-[1.55] font-display"
        >
          {characters.map((character, i) => {
            const targetProgress = (i + 1) / characters.length;
            const isRevealed = revealedProgress >= targetProgress;
            return (
              <span
                key={i}
                className={`transition-[color,opacity] duration-150 ease-out font-normal ${
                  isRevealed
                    ? "text-[#10192B] dark:text-slate-100 opacity-100"
                    : "text-slate-400 dark:text-slate-500 opacity-45 dark:opacity-35"
                }`}
              >
                {character}
              </span>
            );
          })}
        </p>

        <AboutStats statsRef={statsRef} initialStats={initialStats} />
      </div>
    </div>
  );
}

export default AboutIntroSection;
