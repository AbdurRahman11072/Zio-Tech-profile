"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/navigation.data";
import { handleSectionScroll } from "@/lib/scroll-utils";
import { MobileMenu } from "./navbar/mobile-menu";
import PrimaryButton from "../ui/primary-button";
import { ThemeToggle } from "../ui/theme-toggle";
import { ZioLogo } from "../ui/zio-logo";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-4 sm:top-6 inset-x-0 z-50 max-w-7xl mx-auto flex justify-center px-5 sm:px-6 md:px-8 pointer-events-none">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-auto w-full rounded-full transition-all duration-300 flex items-center justify-between px-3.5 sm:px-4 py-2 border border-[#103A5E]/12 dark:border-[#5EC2F0]/18 ${
          isScrolled
            ? "bg-white/95 dark:bg-[#0C1A29]/95 backdrop-blur-xl shadow-[0_14px_40px_rgba(16,58,94,0.14)] dark:shadow-[0_14px_44px_rgba(3,9,18,0.85)]"
            : "bg-white/88 dark:bg-[#0C1A29]/85 backdrop-blur-xl shadow-[0_8px_28px_rgba(16,58,94,0.09)] dark:shadow-[0_8px_32px_rgba(3,9,18,0.6)]"
        }`}
      >
        {/* Left: ZIO TECH LIMITED Logo (auto-switches light/dark SVG via CSS) */}
        <Link href="/" className="relative inline-flex items-center shrink-0 pl-1">
          <div className="hidden dark:block absolute left-[14%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#06B6D4]/50 blur-md shadow-[0_0_32px_6px_rgba(6,182,212,0.65)] pointer-events-none z-0" />
          <ZioLogo
            variant="full"
            width={168}
            height={53}
            priority
            className="relative z-10 w-[134px] sm:w-[164px] h-auto object-contain"
          />
        </Link>

        {/* Center: Desktop Navigation Links */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={(e) => handleSectionScroll(e, link.href)}
              className="text-[#334155] dark:text-slate-200 hover:text-[#0587CA] dark:hover:text-[#06B6D4] transition-colors duration-200 font-medium text-[14px] xl:text-[15px] tracking-tight relative py-1"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right: Theme Toggle, Consultation CTA & Mobile Menu Button */}
        <div className="flex items-center justify-center">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <ThemeToggle />

            <PrimaryButton
              href="/#contact"
              variant="dark"
              size="sm"
              glow={false}
              arrowBg="#0587CA"
              arrowBgSize={34}
              arrowWidth={20}
              arrowHeight={20}
              className="text-xs sm:text-sm pl-3.5 sm:pl-4 pr-1 sm:pr-1.5 py-1 sm:py-1.5"
            >
              <span className="md:hidden">Contact</span>
              <span className="hidden md:inline">Book Consultation</span>
            </PrimaryButton>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-9 h-9 rounded-full bg-[#F1F6FA] dark:bg-white/5 border border-[#103A5E]/15 dark:border-[#5EC2F0]/20 flex items-center justify-center text-[#10192B] dark:text-white active:scale-95 transition-all cursor-pointer"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-4.5 h-4.5" />
              ) : (
                <Menu className="w-4.5 h-4.5" />
              )}
            </button>
          </div>
        </div>
      </motion.div>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </header>
  );
}

export default Navbar;
