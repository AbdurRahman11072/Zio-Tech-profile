"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { SpecialistItem } from "@/data/specialists.data";

interface SpecialistCardProps {
  specialist: SpecialistItem;
  index: number;
}

function renderSocialIcon(type: string) {
  switch (type) {
    case "linkedin":
      return (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.762-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      );
    case "portfolio":
    default:
      return <Globe className="w-3.5 h-3.5 stroke-[2]" />;
  }
}

export function SpecialistCard({ specialist, index }: SpecialistCardProps) {
  const [imgSrc, setImgSrc] = useState(specialist.image);
  const colIndex = index % 3;
  const delay = colIndex * 0.1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: delay,
        ease: [0.21, 1.02, 0.47, 0.98],
      }}
      className="relative rounded-2xl overflow-hidden group aspect-[4/5] bg-[#E8F1F8] dark:bg-[#0C1A29] border border-[#103A5E]/14 dark:border-[#5EC2F0]/18 hover:border-[#0587CA]/50 dark:hover:border-[#06B6D4]/50 transition-all duration-300 shadow-[0_14px_38px_rgba(16,58,94,0.14)] dark:shadow-[0_16px_44px_rgba(3,9,18,0.65)]"
    >
      {/* Portrait Image */}
      <div className="w-full h-full relative">
        <Image
          src={imgSrc}
          alt={specialist.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          onError={() => setImgSrc("/zio/isar-uddin.png")}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060D17] via-[#060D17]/30 to-transparent pointer-events-none" />
      </div>

      {/* Hover Blue/Cyan Accent Scrim */}
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0587CA]/95 via-[#0C1A29]/80 to-transparent pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out" />

      {/* Always-Readable Name, Role & Specialty */}
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-col justify-end z-20">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h3 className="text-white font-display font-bold text-xl sm:text-2xl tracking-tight leading-tight">
              {specialist.name}
            </h3>
            <p className="text-[#5EC2F0] group-hover:text-white text-sm sm:text-base font-medium mt-0.5 transition-colors">
              {specialist.role}
            </p>
            <p className="text-slate-300 group-hover:text-white/90 text-xs mt-1.5 leading-snug">
              {specialist.specialty}
            </p>
          </div>

          {specialist.socials.length > 0 && (
            <div className="flex items-center gap-1.5 shrink-0">
              {specialist.socials.map((soc) => (
                <Link
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${specialist.name} ${soc.name}`}
                  className="w-8 h-8 rounded-lg bg-[#0C1A29]/85 border border-white/20 text-white hover:bg-white hover:text-[#0C1A29] flex items-center justify-center transition-colors"
                >
                  {renderSocialIcon(soc.type)}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
