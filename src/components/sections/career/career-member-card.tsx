"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CareerTeamMember } from "@/types/career.types";
import { getLocalTeamPhoto } from "@/services/user.service";

interface CareerMemberCardProps {
  member: CareerTeamMember;
  index: number;
}

export function CareerMemberCard({ member, index }: CareerMemberCardProps) {
  const [imgSrc, setImgSrc] = useState(
    member.image || getLocalTeamPhoto(member.name, index)
  );

  useEffect(() => {
    setImgSrc(member.image || getLocalTeamPhoto(member.name, index));
  }, [member.image, member.name, index]);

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
      className="relative rounded-2xl overflow-hidden group aspect-[4/5] bg-[#E8F1F8] dark:bg-[#0C1A29] border border-[#103A5E]/14 dark:border-[#5EC2F0]/18 hover:border-[#0587CA]/50 dark:hover:border-[#06B6D4]/50 transition-all duration-300 shadow-[0_14px_36px_rgba(16,58,94,0.12)] dark:shadow-lg"
    >
      <div className="w-full h-full relative">
        <Image
          src={imgSrc}
          alt={member.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          onError={() => setImgSrc(getLocalTeamPhoto(member.name, index))}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060D17] via-[#060D17]/25 to-transparent pointer-events-none" />
      </div>

      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0587CA]/90 via-[#0C1A29]/75 to-transparent pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out" />

      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-col justify-end z-20">
        <h3 className="text-white font-display font-bold text-2xl tracking-tight leading-[1.15]">
          {member.name}
        </h3>
        <p className="text-[#5EC2F0] group-hover:text-white text-base leading-snug mt-1 transition-colors">
          {member.role}
        </p>
      </div>
    </motion.div>
  );
}

export default CareerMemberCard;
