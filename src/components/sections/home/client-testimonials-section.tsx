"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DEFAULT_REVIEWS } from "@/data/testimonials.data";
import { TestimonialCard } from "./testimonials/testimonial-card";

export function ClientTestimonialsSection() {
  const reviews = DEFAULT_REVIEWS;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const totalReviews = reviews.length;

  const paginate = useCallback(
    (step: number) => {
      if (totalReviews === 0) return;
      setCurrentIndex((prev) => {
        let next = prev + step;
        if (next < 0) next = totalReviews - 1;
        if (next >= totalReviews) next = 0;
        return next;
      });
    },
    [totalReviews]
  );

  useEffect(() => {
    if (isPaused || totalReviews <= 1) return;
    autoPlayRef.current = setInterval(() => {
      paginate(1);
    }, 4500);
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isPaused, paginate, totalReviews]);

  const getX = (offset: number) => {
    if (offset === 0) return "0%";
    if (offset === 1) return "48%";
    if (offset === -1) return "-48%";
    return offset > 0 ? "95%" : "-95%";
  };

  const getScale = (offset: number) => {
    if (offset === 0) return 1;
    if (Math.abs(offset) === 1) return 0.86;
    return 0.72;
  };

  const getRotateY = (offset: number) => {
    if (offset === 0) return 0;
    if (offset === -1) return 22;
    if (offset === 1) return -22;
    return offset > 0 ? -36 : 36;
  };

  const getOpacity = (offset: number) => {
    if (offset === 0) return 1;
    if (Math.abs(offset) === 1) return 0.55;
    return 0;
  };

  const getZIndex = (offset: number) => {
    if (offset === 0) return 40;
    if (Math.abs(offset) === 1) return 20;
    return 0;
  };

  const getFilter = (offset: number) => {
    if (offset === 0) return "brightness(1) blur(0px)";
    if (Math.abs(offset) === 1) return "brightness(0.7) blur(0.6px)";
    return "brightness(0.4) blur(2px)";
  };

  return (
    <section
      id="testimonials"
      className="relative w-full overflow-hidden py-16 md:py-24 lg:py-28 bg-background"
    >
      {/* Background Subtle Ambience & Grid Lines */}
      <div className="absolute inset-0 max-w-7xl mx-auto pointer-events-none z-0">
        <div className="absolute left-0 top-0 bottom-0 w-px bg-[#103A5E]/[0.11] dark:bg-[#5EC2F0]/[0.12]" />
        <div className="absolute right-0 top-0 bottom-0 w-px bg-[#103A5E]/[0.11] dark:bg-[#5EC2F0]/[0.12]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[380px] bg-[#06B6D4]/[0.06] rounded-full blur-[140px] pointer-events-none" />
      </div>

      {/* Header Container */}
      <div className="max-w-4xl w-full mx-auto px-6 flex flex-col items-center text-center mb-10 sm:mb-12 relative z-10">
        <span className="text-[#0369A1] dark:text-[#06B6D4] font-mono text-sm sm:text-base uppercase tracking-[0.14em] mb-3">
          [ client_feedback.log ]
        </span>
        <h2 className="text-3xl md:text-4xl lg:text-[42px] font-display font-bold text-foreground tracking-tight leading-tight">
          What Our Clients Say About{" "}
          <span className="font-serif italic font-normal text-[#0587CA] dark:text-[#5EC2F0]">
            Working with ZIO TECH
          </span>
        </h2>
      </div>

      {/* 3D Album Coverflow Stage */}
      <div
        className="relative w-full max-w-[1400px] mx-auto px-5 sm:px-6 z-10"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        style={{ perspective: "1300px" }}
      >
        <div className="relative w-full h-[460px] sm:h-[430px] md:h-[410px] flex items-center justify-center">
          {reviews.map((rev, idx) => {
            let offset = idx - currentIndex;
            if (offset > totalReviews / 2) offset -= totalReviews;
            if (offset < -totalReviews / 2) offset += totalReviews;

            const isCenter = offset === 0;
            const isVisible = Math.abs(offset) <= 1;

            return (
              <motion.div
                key={rev.id}
                initial={false}
                animate={{
                  x: getX(offset),
                  scale: getScale(offset),
                  rotateY: getRotateY(offset),
                  opacity: getOpacity(offset),
                  zIndex: getZIndex(offset),
                  filter: getFilter(offset),
                }}
                transition={{
                  duration: 0.7,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                }}
                onClick={() => {
                  if (!isCenter) setCurrentIndex(idx);
                }}
                className={`absolute inset-0 m-auto h-fit w-full max-w-[92vw] sm:max-w-xl md:max-w-2xl lg:max-w-[700px] transition-shadow duration-300 ${
                  isCenter
                    ? "cursor-default drop-shadow-[0_20px_50px_rgba(6,182,212,0.16)]"
                    : "cursor-pointer hover:brightness-95"
                } ${!isVisible ? "pointer-events-none" : ""}`}
              >
                <TestimonialCard item={rev} />
              </motion.div>
            );
          })}
        </div>

        {/* Accessible Carousel Controls & Indicators */}
        <div className="flex items-center justify-center gap-4 mt-4">
          <button
            type="button"
            onClick={() => paginate(-1)}
            aria-label="Previous testimonial"
            className="w-10 h-10 rounded-full bg-white dark:bg-[#0C1A29] border border-[#103A5E]/18 dark:border-[#5EC2F0]/25 hover:border-[#0587CA] dark:hover:border-[#06B6D4] text-[#103A5E] dark:text-slate-200 hover:text-[#0587CA] dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer shadow-xs dark:shadow-none"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            {reviews.map((rev, idx) => (
              <button
                type="button"
                key={rev.id}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`View testimonial ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === currentIndex
                    ? "w-8 bg-[#0587CA]"
                    : "w-2.5 bg-slate-300 dark:bg-slate-600 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => paginate(1)}
            aria-label="Next testimonial"
            className="w-10 h-10 rounded-full bg-white dark:bg-[#0C1A29] border border-[#103A5E]/18 dark:border-[#5EC2F0]/25 hover:border-[#0587CA] dark:hover:border-[#06B6D4] text-[#103A5E] dark:text-slate-200 hover:text-[#0587CA] dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer shadow-xs dark:shadow-none"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
