"use client";

import React, { useEffect, useRef, useState } from "react";
import { type StatsData, DEFAULT_ABOUT_STATS } from "@/services/stats.service";

interface AboutStatsProps {
  statsRef: React.RefObject<HTMLDivElement | null>;
  initialStats?: StatsData | null;
}

const JOURNEY_MILESTONES = [
  {
    year: "2019",
    title: "ZIO TECH LIMITED Founded",
    desc: "Started in Dhaka to give companies direct access to strong software and telecom engineers without in-house recruiting overhead.",
  },
  {
    year: "2025",
    title: "Enterprise Dedicated Teams",
    desc: "Stood up our first long-term, multi-engineer dedicated product teams operating seamlessly for international enterprise clients.",
  },
  {
    year: "2026",
    title: "Cloud, DevOps & SecOps Expansion",
    desc: "Expanded into full AWS cloud migrations, automated CI/CD pipelines, ISO 27001-aligned security audits, and 24/7 managed monitoring.",
  },
];

export function AboutStats({ statsRef, initialStats }: AboutStatsProps) {
  const targetStats = initialStats || DEFAULT_ABOUT_STATS;
  const [counts, setCounts] = useState({
    globalClients: targetStats.globalClients,
    activeTeams: targetStats.activeTeams,
    sectorsServed: targetStats.sectorsServed,
  });
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    const node = statsRef.current;
    if (!node || hasAnimatedRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          observer.disconnect();

          const duration = 1400;
          const steps = 36;
          const intervalTime = duration / steps;
          let step = 0;

          timer = setInterval(() => {
            step++;
            const progress = step / steps;
            const ease = 1 - Math.pow(1 - progress, 3);

            setCounts({
              globalClients: Math.floor(targetStats.globalClients * ease),
              activeTeams: Math.floor(targetStats.activeTeams * ease),
              sectorsServed: Math.floor(targetStats.sectorsServed * ease),
            });

            if (step >= steps) {
              if (timer) clearInterval(timer);
              setCounts({
                globalClients: targetStats.globalClients,
                activeTeams: targetStats.activeTeams,
                sectorsServed: targetStats.sectorsServed,
              });
            }
          }, intervalTime);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => {
      if (timer) clearInterval(timer);
      observer.disconnect();
    };
  }, [statsRef, targetStats]);

  const statItems = [
    { value: `${counts.globalClients}+`, label: "Global Clients" },
    { value: `${counts.activeTeams}+`, label: "Active Client Teams" },
    { value: `${counts.sectorsServed}+`, label: "Sectors Served" },
    { value: targetStats.uptimeSla, label: "Target Uptime SLA" },
  ];

  return (
    <div className="w-full">
      {/* 4-Column Metric Row */}
      <div
        ref={statsRef}
        className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 items-center justify-between w-full pt-14 md:pt-18 lg:pt-20"
      >
        {statItems.map((item) => (
          <div
            key={item.label}
            className="about-stat flex flex-col items-center text-center rounded-2xl bg-white dark:bg-[#0C1A29]/60 border border-[#103A5E]/12 dark:border-[#5EC2F0]/12 shadow-xs dark:shadow-none py-6 px-4"
          >
            <span className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold zio-gradient-text leading-tight">
              {item.value}
            </span>
            <span className="text-[#475569] dark:text-slate-300 font-sans text-sm sm:text-base font-normal mt-2">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      {/* ZIO TECH Journey Timeline (changelog.md) */}
      <div className="mt-12 pt-10 border-t border-[#103A5E]/12 dark:border-[#5EC2F0]/14">
        <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#4DC9A0] block mb-5">
          changelog.md // Our Journey So Far
        </span>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {JOURNEY_MILESTONES.map((milestone) => (
            <div
              key={milestone.year}
              className="rounded-2xl bg-white dark:bg-[#0C1A29]/80 border border-[#103A5E]/12 dark:border-[#5EC2F0]/14 shadow-xs dark:shadow-none p-5 sm:p-6 flex flex-col gap-2"
            >
              <span className="inline-flex w-fit px-3 py-0.5 rounded-full bg-[#0587CA]/10 dark:bg-[#0587CA]/15 border border-[#0587CA]/25 dark:border-[#06B6D4]/30 text-[#0369A1] dark:text-[#5EC2F0] font-mono text-xs font-semibold">
                {milestone.year}
              </span>
              <h3 className="text-base sm:text-lg font-display font-semibold text-foreground mt-1">
                {milestone.title}
              </h3>
              <p className="text-xs sm:text-sm text-primary-text leading-relaxed">
                {milestone.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AboutStats;
