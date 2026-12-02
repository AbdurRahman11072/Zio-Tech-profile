"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Calendar, ShieldCheck, ChevronRight } from "lucide-react";
import { SectionContainer } from "@/components/ui/section-container";
import { contactDetails } from "@/data/footer.data";

export interface LegalSection {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface LegalPageLayoutProps {
  badge: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export function LegalPageLayout({
  badge,
  title,
  titleAccent,
  subtitle,
  lastUpdated,
  sections,
}: LegalPageLayoutProps) {
  const [activeSectionId, setActiveSectionId] = React.useState<string>(
    sections[0]?.id || ""
  );

  React.useEffect(() => {
    if (!sections || sections.length === 0) return;

    const handleScroll = () => {
      if (window.scrollY < 280) {
        setActiveSectionId(sections[0].id);
        return;
      }

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;
      if (isAtBottom) {
        setActiveSectionId(sections[sections.length - 1].id);
        return;
      }

      const centerY = window.innerHeight / 2;
      const zoneTop = centerY - 260;
      const zoneBottom = centerY + 260;

      let bestSectionId = "";
      let highestScore = -1;

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        const overlapTop = Math.max(rect.top, zoneTop);
        const overlapBottom = Math.min(rect.bottom, zoneBottom);
        const overlap = Math.max(0, overlapBottom - overlapTop);
        if (overlap <= 0) continue;

        const coversCenter = rect.top <= centerY && rect.bottom >= centerY;
        const score = overlap + (coversCenter ? 150 : 0);

        if (score > highestScore) {
          highestScore = score;
          bestSectionId = section.id;
        }
      }

      if (bestSectionId) {
        setActiveSectionId(bestSectionId);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  const handleSectionClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top: y, behavior: "smooth" });
      setActiveSectionId(id);
      window.history.pushState(null, "", `#${id}`);
    }
  };

  return (
    <div className="relative w-full">
      <section className="relative w-full pt-36 sm:pt-40 md:pt-44 pb-16 md:pb-24 overflow-hidden">
        <div className="absolute top-0 inset-x-0 w-full h-[540px] pointer-events-none z-0 overflow-hidden select-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[350px] bg-[#06B6D4]/15 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute top-0 inset-0 bg-gradient-to-b from-[#060D17]/30 via-[#060D17]/80 to-[#060D17]" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-400 mb-6"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-slate-300">Legal</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-[#06B6D4] font-medium">
              {title} {titleAccent}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0C1A29] border border-[#5EC2F0]/20 text-[#5EC2F0] text-xs sm:text-sm font-mono font-medium mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#06B6D4]" />
            <span>{badge}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-display font-bold text-white tracking-tight leading-[1.12] mb-6"
          >
            {title}{" "}
            <span className="font-serif italic font-normal text-[#5EC2F0]">
              {titleAccent}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-primary-text text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-6 font-normal"
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-300 bg-[#0C1A29] border border-[#5EC2F0]/18 px-4 py-1.5 rounded-full"
          >
            <Calendar className="w-3.5 h-3.5 text-[#4DC9A0]" />
            <span>Effective: {lastUpdated} · ZIO TECH LIMITED</span>
          </motion.div>
        </div>
      </section>

      <SectionContainer
        extendTopBorder={false}
        showTopBorder={true}
        crossMarkers={true}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            <aside className="lg:col-span-4 flex flex-col space-y-4 lg:sticky lg:top-28 self-start">
              <div className="p-6 rounded-2xl bg-[#0C1A29] border border-[#5EC2F0]/16 shadow-[0_15px_40px_rgba(3,9,18,0.55)]">
                <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-[#5EC2F0]/14 text-white font-semibold text-sm">
                  <ShieldCheck className="w-4 h-4 text-[#4DC9A0]" />
                  <span>Document Outline</span>
                </div>
                <nav className="flex flex-col space-y-1.5">
                  {sections.map((section, idx) => {
                    const isActive = activeSectionId === section.id;
                    return (
                      <a
                        key={section.id}
                        href={`#${section.id}`}
                        onClick={(e) => handleSectionClick(section.id, e)}
                        className={`text-xs sm:text-sm py-2 px-3 rounded-lg flex items-center justify-between transition-all duration-200 group ${
                          isActive
                            ? "text-[#5EC2F0] bg-[#0587CA]/15 border-l-2 border-[#06B6D4] font-semibold pl-2.5"
                            : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
                        }`}
                      >
                        <span className="truncate">
                          <span
                            className={`mr-1.5 ${
                              isActive ? "text-[#06B6D4] font-bold" : "text-slate-500"
                            }`}
                          >
                            {idx + 1}.
                          </span>
                          {section.title}
                        </span>
                        <ChevronRight
                          className={`w-3.5 h-3.5 transition-transform shrink-0 ${
                            isActive ? "text-[#06B6D4]" : "text-slate-600"
                          }`}
                        />
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="p-5 rounded-xl bg-[#0C1A29] border border-[#5EC2F0]/16 text-xs text-slate-300 flex flex-col space-y-2">
                <span className="text-white font-semibold">
                  Questions about compliance or legal terms?
                </span>
                <p className="leading-relaxed">
                  Contact ZIO TECH LIMITED in Dhaka at{" "}
                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="text-[#06B6D4] hover:underline font-medium"
                  >
                    {contactDetails.email}
                  </a>{" "}
                  or {contactDetails.phone}.
                </p>
              </div>
            </aside>

            <article className="lg:col-span-8 flex flex-col space-y-8 text-slate-300 leading-relaxed text-sm sm:text-base">
              {sections.map((section, idx) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-32 p-7 sm:p-9 rounded-2xl bg-[#0C1A29]/90 border border-[#5EC2F0]/16 shadow-lg"
                >
                  <h2 className="text-xl sm:text-2xl font-display font-bold text-white mb-4 tracking-tight flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-[#0587CA]/15 border border-[#06B6D4]/30 text-[#5EC2F0] text-xs font-mono font-bold flex items-center justify-center shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{section.title}</span>
                  </h2>
                  <div className="text-slate-300 space-y-4 font-normal text-[15px] sm:text-base leading-relaxed">
                    {section.content}
                  </div>
                </section>
              ))}
            </article>
          </div>
        </div>
      </SectionContainer>
    </div>
  );
}
