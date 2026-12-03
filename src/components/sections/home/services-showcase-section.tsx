"use client";

import React, { useState } from "react";
import { GridSpark } from "@/components/ui/section-container";
import { servicesData } from "@/data/services.data";
import { ServicePreviewCard } from "./services/service-preview-card";
import { motion } from "framer-motion";

export function ServicesShowcaseSection() {
  const [activeService, setActiveService] = useState<number>(0);
  const current = servicesData[activeService];

  return (
    <div id="services" className="relative w-full">
      {/* Middle Vertical Divider Line — aligned to exact 5/12 column boundary */}
      <div className="hidden lg:block absolute left-[41.6667%] -top-32 -bottom-32 w-px bg-[#103A5E]/[0.11] dark:bg-[#5EC2F0]/[0.14] pointer-events-none z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <GridSpark className="w-5 h-5 sm:w-6 sm:h-6 text-[#103A5E]/30 dark:text-[#5EC2F0]/45" />
        </div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-10">
          <GridSpark className="w-5 h-5 sm:w-6 sm:h-6 text-[#103A5E]/30 dark:text-[#5EC2F0]/45" />
        </div>
      </div>

      <div className="relative w-full grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-0 items-start">
        {/* Left Column on Desktop / Bottom Preview on Mobile */}
        <div className="order-2 lg:order-1 relative lg:col-span-5 lg:pr-8 xl:pr-10">
          <ServicePreviewCard current={current} />
        </div>

        {/* Right Column on Desktop / Top List on Mobile */}
        <div className="order-1 lg:order-2 lg:col-span-7 lg:pl-8 xl:pl-12 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-4 sm:mb-6"
          >
            <span className="text-[#0369A1] dark:text-[#06B6D4] text-sm sm:text-base font-mono uppercase tracking-[0.14em] inline-block">
              [ What We Do — Core Services ]
            </span>
            <p className="text-primary-text text-sm sm:text-base mt-2 max-w-xl">
              Six specialized practice areas, one accountable engineering team—from first line of code to the systems that keep it running.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col w-full"
          >
            {servicesData.map((service, index) => {
              const isActive = activeService === index;
              return (
                <button
                  type="button"
                  key={service.id}
                  onMouseEnter={() => setActiveService(index)}
                  onFocus={() => setActiveService(index)}
                  onClick={() => setActiveService(index)}
                  className="group text-left cursor-pointer py-3 md:py-4 border-b border-[#103A5E]/10 dark:border-[#5EC2F0]/10 last:border-b-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#0587CA] dark:focus-visible:outline-[#06B6D4]"
                >
                  <div className="flex items-center gap-3.5 sm:gap-5">
                    <span
                      className={`text-sm sm:text-base font-mono font-medium transition-colors duration-200 shrink-0 ${
                        isActive
                          ? "text-[#0F766E] dark:text-[#4DC9A0]"
                          : "text-slate-400 dark:text-slate-500 group-hover:text-[#0369A1] dark:group-hover:text-slate-300"
                      }`}
                    >
                      [{service.index}]
                    </span>
                    <h3
                      className={`text-2xl sm:text-3xl md:text-4xl xl:text-[42px] font-display font-bold tracking-tight transition-colors duration-200 ${
                        isActive
                          ? "text-[#0587CA] dark:text-[#06B6D4]"
                          : "text-slate-400 dark:text-slate-500 group-hover:text-[#10192B] dark:group-hover:text-slate-200"
                      }`}
                    >
                      {service.displayTitle}
                    </h3>
                  </div>
                </button>
              );
            })}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default ServicesShowcaseSection;
