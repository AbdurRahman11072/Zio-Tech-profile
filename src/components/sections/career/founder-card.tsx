"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FounderMember } from "@/types/career.types";
import { getLocalTeamPhoto } from "@/services/user.service";
import { ZioLogo } from "@/components/ui/zio-logo";

interface FounderCardProps {
  member: FounderMember;
  index: number;
}

export function FounderCard({ member, index }: FounderCardProps) {
  const [imgSrc, setImgSrc] = useState(
    member.image || getLocalTeamPhoto(member.name, index)
  );

  useEffect(() => {
    setImgSrc(member.image || getLocalTeamPhoto(member.name, index));
  }, [member.image, member.name, index]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.21, 1.02, 0.47, 0.98],
      }}
      className="group relative overflow-hidden transition-all duration-300 shadow-[0_14px_36px_rgba(16,58,94,0.12)] dark:shadow-[0_16px_40px_rgba(3,9,18,0.65)] flex flex-col"
    >
      <div className="relative w-full aspect-[4/4.5] overflow-hidden rounded-xl border border-[#103A5E]/15 dark:border-[#5EC2F0]/20 bg-[#EEF4F9] dark:bg-[#0C1A29]">
        <Image
          src={imgSrc}
          alt={member.name}
          fill
          priority
          sizes="(max-width: 640px) 100vw, 380px"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          onError={() => setImgSrc(getLocalTeamPhoto(member.name, index))}
        />
        <div className="absolute inset-0 bg-[#06B6D4]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </div>

      <div className="w-full mt-4 rounded-xl px-5 py-3 bg-white dark:bg-[#0C1A29] border border-[#103A5E]/14 dark:border-[#5EC2F0]/18 flex items-center justify-between gap-4 relative z-10">
        <div className="flex flex-col">
          <h3 className="text-foreground font-display font-bold text-xl md:text-2xl tracking-tight leading-snug">
            {member.name}
          </h3>
          <p className="text-[#0369A1] dark:text-[#5EC2F0] text-sm md:text-base font-medium mt-0.5 tracking-tight">
            {member.role}
          </p>
        </div>

        <div className="w-12 h-12 rounded-xl bg-[#EEF5FB] dark:bg-[#132338] border border-[#0587CA]/30 dark:border-[#06B6D4]/35 flex items-center justify-center p-2 group-hover:scale-105 transition-all duration-300 shrink-0">
          <ZioLogo
            variant="icon"
            alt={member.badgeAlt || "ZIO TECH LIMITED Badge"}
            width={34}
            height={34}
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </motion.div>
  );
}

export default FounderCard;
