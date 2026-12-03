"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { processSteps } from "@/data/process.data";
import { ProcessCard } from "./design-process/process-card";

gsap.registerPlugin(ScrollTrigger);

export function DesignProcessSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return;

    const getPinStart = () => {
      const sectionEl = sectionRef.current;
      if (!sectionEl) return "bottom bottom";
      const vh = window.innerHeight;
      const sectionH = sectionEl.offsetHeight;
      // Wait until the full step cards (bottom of section) are completely inside
      // the viewport before pinning and beginning the scroll animation.
      if (sectionH >= vh - 32) {
        return "bottom bottom";
      }
      const centeredTop = Math.round((vh - sectionH) / 2) + 20;
      const clampedTop = Math.min(vh - sectionH - 16, Math.max(16, centeredTop));
      return `top ${clampedTop}px`;
    };

    const mm = gsap.matchMedia();

    // Desktop: GSAP pinned cascading card-deck stacking animation once full cards are in view
    mm.add("(min-width: 768px)", () => {
      const track = trackRef.current;
      if (!track) return;
      const cards = gsap.utils.toArray<HTMLElement>(".process-card", track);
      if (cards.length < 2) return;

      const getStepDistance = () => {
        const cardWidth = cards[0]?.offsetWidth || 320;
        const gap = 16;
        const containerWidth = containerRef.current
          ? containerRef.current.clientWidth - 64
          : 1216;
        const maxVisibleForFit =
          cards.length > 1
            ? Math.floor((containerWidth - cardWidth) / (cards.length - 1))
            : cardWidth;
        const visibleWidth = Math.max(
          110,
          Math.min(Math.round(cardWidth * 0.5), maxVisibleForFit)
        );
        return Math.max(80, cardWidth + gap - visibleWidth);
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          pinSpacing: true,
          scrub: 0.8,
          start: getPinStart,
          end: () => `+=${(cards.length - 1) * 380}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      for (let i = 1; i < cards.length; i++) {
        tl.to(
          cards[i],
          {
            x: () => -i * getStepDistance(),
            ease: "power2.inOut",
            duration: 1,
          },
          (i - 1) * 0.4
        );
      }

      if (progressBarRef.current) {
        tl.fromTo(
          progressBarRef.current,
          { scaleX: 0.08 },
          { scaleX: 1, ease: "none", duration: tl.duration() },
          0
        );
      }
    });

    // Mobile: Vertical pinned card-stacking animation once full Step 01 card is in view
    mm.add("(max-width: 767px)", () => {
      const track = trackRef.current;
      if (!track) return;
      const cards = gsap.utils.toArray<HTMLElement>(".process-card", track);
      if (cards.length < 2) return;

      const visibleHeight = 16;
      const enterDistance = Math.min(window.innerHeight * 0.55, 360);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          pinSpacing: true,
          scrub: 1.2,
          start: getPinStart,
          end: () => `+=${(cards.length - 1) * 420}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      for (let i = 1; i < cards.length; i++) {
        const targetY = i * visibleHeight;
        tl.fromTo(
          cards[i],
          {
            y: enterDistance,
            opacity: 0.15,
          },
          {
            y: targetY,
            opacity: 1,
            ease: "power2.out",
            duration: 1,
          },
          (i - 1) * 0.55
        );
      }

      if (progressBarRef.current) {
        tl.fromTo(
          progressBarRef.current,
          { scaleX: 0.08 },
          { scaleX: 1, ease: "none", duration: tl.duration() },
          0
        );
      }
    });

    const refreshTriggers = () => {
      ScrollTrigger.refresh();
    };

    const t1 = setTimeout(refreshTriggers, 250);
    const t2 = setTimeout(refreshTriggers, 1350);
    window.addEventListener("load", refreshTriggers);
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(refreshTriggers).catch(() => {});
    }

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("load", refreshTriggers);
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative z-10 w-full overflow-hidden bg-gradient-to-b from-[#EAF2FA] via-[#F2F7FC] to-[#E6F0F8] dark:from-[#081322] dark:via-[#0C1A29] dark:to-[#060D17] flex items-center justify-center border-y border-[#103A5E]/12 dark:border-[#5EC2F0]/14"
    >
      {/* Blueprint Grid Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0 opacity-50 dark:opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[360px] bg-[#0587CA]/10 dark:bg-[#0587CA]/20 blur-[140px] pointer-events-none z-0"
      />

      <div
        ref={containerRef}
        className="relative z-10 w-full max-w-7xl mx-auto flex flex-col px-5 sm:px-6 md:px-8 pt-16 pb-10 md:pt-16 md:pb-12"
      >
        {/* Header Area */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5 md:mb-3.5">
          <span className="text-[#0369A1] dark:text-[#06B6D4] font-mono text-sm sm:text-base uppercase tracking-[0.14em]">
            [ Engineering Delivery Process ]
          </span>
          <span className="hidden md:inline-flex items-center gap-2 text-xs font-mono text-[#475569] dark:text-slate-400">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0587CA] dark:bg-[#06B6D4] animate-pulse" />
            Scroll to step through 01–06
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 lg:gap-8 mb-5 md:mb-7 w-full">
          <div className="flex flex-col items-start lg:w-1/2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[38px] font-display font-bold text-foreground tracking-tight leading-[1.12] max-w-xl">
              A Faster, Secure Way To Build{" "}
              <span className="font-serif italic font-normal text-[#0587CA] dark:text-[#5EC2F0]">
                Enterprise Software.
              </span>
            </h2>
          </div>

          <div className="lg:w-[45%] flex items-center">
            <p className="text-[#475569] dark:text-slate-300 text-sm md:text-[15px] leading-relaxed font-sans max-w-md lg:ml-auto">
              Short sprint cycles and working demos over long specs—combining
              discovery, ISO 27001-aligned security, CI/CD engineering, and
              named 24/7 post-launch support.
            </p>
          </div>
        </div>

        {/* Scrubbed Stage Progress Track */}
        <div
          aria-hidden="true"
          className="w-full h-[2px] bg-[#103A5E]/15 dark:bg-[#5EC2F0]/15 rounded-full overflow-hidden mb-5 md:mb-7"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-gradient-to-r from-[#0587CA] via-[#06B6D4] to-[#4DC9A0] will-change-transform"
            style={{ transform: "scaleX(0.08)" }}
          />
        </div>

        {/* Dynamic Horizontal / Vertical Pinned Card-Deck Track */}
        <div className="w-full py-2 md:py-3 flex justify-center md:justify-start">
          <div
            ref={trackRef}
            className="relative flex flex-col md:flex-row md:flex-nowrap items-center md:items-stretch md:gap-4 w-full md:w-max md:min-w-full min-h-[360px] md:min-h-0"
          >
            {processSteps.map((item, index) => (
              <ProcessCard key={item.step} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default DesignProcessSection;
