"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ChevronRight, CheckCircle2 } from "lucide-react";
import { SectionContainer } from "@/components/ui/section-container";

const ORBIT_DASH_SIZE = 12;
const ORBIT_DASH_GAP = 10;

export function BlogsNewsletterOrbitSection() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSubscribed(true);
      setEmail("");
    }, 500);
  };

  return (
    <SectionContainer
      showTopBorder={true}
      showBottomBorder={true}
      showVerticalBorders={false}
      crossMarkers={true}
      noPadding={true}
      containerClassName="bg-[#060D17]"
      backgroundContent={
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
          style={{
            background:
              "linear-gradient(115deg, #060D17 0%, #132338 35%, #1E1B4B 68%, #0891A8 100%)",
          }}
        >
          <div className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_700px_450px_at_50%_50%,rgba(6,182,212,0.22)_0%,rgba(5,135,202,0.06)_50%,transparent_80%)]" />

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1300px] h-[1300px] flex items-center justify-center pointer-events-none z-0 scale-[0.45] sm:scale-[0.68] md:scale-[0.88] lg:scale-100 origin-center">
            {[700, 900, 1100].map((size, idx) => (
              <svg
                key={size}
                className="absolute pointer-events-none"
                style={{ width: `${size}px`, height: `${size}px` }}
                viewBox={`0 0 ${size} ${size}`}
              >
                <circle
                  cx={size / 2}
                  cy={size / 2}
                  r={size / 2 - 1}
                  fill="none"
                  stroke={`rgba(94, 194, 240, ${0.24 - idx * 0.04})`}
                  strokeWidth="1.5"
                  strokeDasharray={`${ORBIT_DASH_SIZE} ${ORBIT_DASH_GAP}`}
                />
              </svg>
            ))}
          </div>
        </div>
      }
    >
      <div className="relative w-full min-h-[420px] sm:min-h-[480px] flex items-center justify-center py-20">
        <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.18] font-display mb-4"
          >
            Stay Ahead on Cloud, Security{" "}
            <span className="font-serif italic font-normal text-[#5EC2F0]">
              &amp; Engineering Updates.
            </span>
          </motion.h2>

          <p className="text-slate-200 text-sm sm:text-base max-w-xl mx-auto mb-8 font-normal leading-relaxed">
            Receive practical advisories, DevSecOps guides, and software
            architecture briefs directly from ZIO TECH LIMITED.
          </p>

          <form onSubmit={handleSubmit} className="w-full max-w-xl">
            {isSubscribed ? (
              <div
                role="status"
                aria-live="polite"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#4DC9A0]/15 border border-[#4DC9A0]/35 text-[#4DC9A0] text-sm font-medium"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>Subscribed! You&apos;ll hear from ZIO TECH LIMITED soon.</span>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative flex-1 flex items-center">
                  <Mail className="absolute left-4 w-5 h-5 text-slate-400 pointer-events-none" />
                  <label htmlFor="zio-newsletter-email" className="visually-hidden">
                    Email address for ZIO TECH engineering updates
                  </label>
                  <input
                    id="zio-newsletter-email"
                    name="newsletterEmail"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full min-h-[52px] pl-12 pr-4 py-3.5 bg-white text-[#10192B] placeholder:text-slate-500 rounded-xl text-base font-sans focus:outline-none focus:ring-2 focus:ring-[#06B6D4]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[52px] rounded-xl bg-primary hover:bg-[#046BA3] active:scale-[0.98] text-white text-base font-semibold transition-all duration-200 shrink-0 shadow-[0_4px_20px_rgba(5,135,202,0.45)] disabled:opacity-60 cursor-pointer"
                >
                  <span>{isLoading ? "Subscribing..." : "Subscribe"}</span>
                  <ChevronRight className="w-5 h-5 stroke-2" />
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </SectionContainer>
  );
}

export default BlogsNewsletterOrbitSection;
