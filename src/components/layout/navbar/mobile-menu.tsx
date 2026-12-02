"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronRight } from "lucide-react";
import { navLinks } from "@/data/navigation.data";
import { handleSectionScroll } from "@/lib/scroll-utils";
import PrimaryButton from "@/components/ui/primary-button";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#030812]/75 backdrop-blur-md z-40 lg:hidden pointer-events-auto"
          />

          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-4 inset-x-4 z-50 lg:hidden pointer-events-auto bg-[#0C1A29]/98 backdrop-blur-2xl border border-[#5EC2F0]/20 rounded-3xl p-5 shadow-[0_24px_70px_rgba(0,0,0,0.85)] flex flex-col gap-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#5EC2F0]/15">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#132338] border border-[#5EC2F0]/20 flex items-center justify-center p-1.5">
                  <Image
                    src="/zio/ziotech-icon-dark.svg"
                    alt="ZIO TECH"
                    width={28}
                    height={28}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-white font-display font-semibold text-sm">
                    ZIO TECH LIMITED
                  </span>
                  <span className="text-[9px] font-mono tracking-[0.16em] text-[#4DC9A0] uppercase">
                    Technology Without Limits
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-1.5 py-1">
              {navLinks.map((link, idx) => {
                const Icon = link.icon;
                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx }}
                  >
                    <Link
                      href={link.href}
                      onClick={(e) => handleSectionScroll(e, link.href, onClose)}
                      className="group flex items-center justify-between p-3 rounded-2xl bg-white/[0.03] hover:bg-[#132338] border border-white/5 hover:border-[#5EC2F0]/25 transition-all duration-200"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-[#132338] border border-[#5EC2F0]/15 flex items-center justify-center text-slate-300 group-hover:text-[#06B6D4] transition-colors shrink-0">
                          <Icon className="w-4 h-4" strokeWidth={2} />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[14px] font-medium text-white group-hover:text-[#06B6D4] transition-colors leading-tight">
                            {link.name}
                          </span>
                          <span className="text-[11px] text-slate-400 font-normal mt-0.5">
                            {link.desc}
                          </span>
                        </div>
                      </div>

                      <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0">
                        <ChevronRight className="w-3.5 h-3.5" />
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-[#5EC2F0]/15 flex flex-col gap-2.5">
              <PrimaryButton
                text="Book a Free Consultation"
                href="/#contact"
                onClick={() => onClose()}
                variant="primary"
                size="md"
                glow="md"
                className="w-full rounded-xl flex justify-between text-sm py-3 pr-3"
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default MobileMenu;
