"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  quickLinks,
  serviceLinks,
  legalLinks,
  certifications,
  contactDetails,
} from "@/data/footer.data";
import { FooterSocial } from "./footer/footer-social";
import { handleSectionScroll } from "@/lib/scroll-utils";
import { ZioLogo } from "@/components/ui/zio-logo";

export function Footer() {
  return (
    <footer className="w-full bg-gradient-to-b from-[#EFF5FA] via-[#F7FAFC] to-[#E6F0F8] dark:from-[#081221] dark:via-[#060D17] dark:to-[#040911] text-header-text pt-16 md:pt-20 relative overflow-hidden z-10 border-t border-[#103A5E]/12 dark:border-[#5EC2F0]/15">
      {/* Subtle Top Cyan Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[220px] bg-[#0587CA]/8 dark:bg-[#0587CA]/12 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-[95%] lg:max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-14">
          {/* Column 1: ZIO TECH Brand Info, Certifications & Contact Actions */}
          <div className="lg:col-span-4 flex flex-col items-start space-y-6">
            <Link
              href="/"
              onClick={(e) => {
                if (typeof window !== "undefined" && window.location.pathname === "/") {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="inline-flex flex-row items-center gap-3 cursor-pointer"
            >
              <ZioLogo
                variant="full"
                alt="ZIO TECH LIMITED Logo"
                width={220}
                height={70}
                className="object-contain"
              />
            </Link>

            <p className="text-primary-text text-[14px] md:text-[15px] leading-relaxed max-w-[360px] font-normal">
              Empowering organizations with end-to-end IT audit, advisory,
              custom software, telecom engineering, security, and managed
              services. Trusted across Bangladesh and beyond since 2019.
            </p>

            {/* ISO & CISA Certification Badges */}
            <div className="flex flex-wrap items-center gap-2">
              {certifications.map((cert) => (
                <span
                  key={cert}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-[#132338] border border-[#0F766E]/25 dark:border-[#4DC9A0]/25 text-xs font-mono font-medium text-[#0F766E] dark:text-[#4DC9A0]"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {cert}
                </span>
              ))}
            </div>

            <FooterSocial />
          </div>

          {/* Column 2: Company & Navigation */}
          <div className="lg:col-span-2">
            <h4 className="text-base md:text-[17px] font-display font-semibold text-foreground mb-6 tracking-tight">
              Company
            </h4>
            <ul className="space-y-3 text-[14px] md:text-[15px] text-primary-text">
              {quickLinks.map((link) => {
                const href = link.href.startsWith("#") ? `/${link.href}` : link.href;
                return (
                  <li key={link.name}>
                    <Link
                      href={href}
                      onClick={(e) => handleSectionScroll(e, href)}
                      className="hover:text-[#0587CA] dark:hover:text-[#4DC9A0] transition-colors duration-200 cursor-pointer"
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 3: Core Services */}
          <div className="lg:col-span-3">
            <h4 className="text-base md:text-[17px] font-display font-semibold text-foreground mb-6 tracking-tight">
              Core Services
            </h4>
            <ul className="space-y-3 text-[14px] md:text-[15px] text-primary-text font-normal">
              {serviceLinks.map((link) => {
                const href = link.href.startsWith("#") ? `/${link.href}` : link.href;
                return (
                  <li key={link.name}>
                    <Link
                      href={href}
                      onClick={(e) => handleSectionScroll(e, href)}
                      className="hover:text-[#0587CA] dark:hover:text-[#4DC9A0] transition-colors duration-200 cursor-pointer"
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div className="lg:col-span-3">
            <h4 className="text-base md:text-[17px] font-display font-semibold text-foreground mb-6 tracking-tight">
              Contact Us
            </h4>
            <div className="space-y-5 text-[14px] md:text-[15px] text-primary-text">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0F766E] dark:text-[#4DC9A0] mt-0.5 shrink-0" />
                <div className="flex flex-col gap-0.5">
                  <div className="text-foreground font-medium text-[14px]">
                    Dhaka Headquarters
                  </div>
                  <a
                    href={contactDetails.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-text hover:text-[#0587CA] dark:hover:text-[#06B6D4] transition-colors text-[13.5px] whitespace-pre-line leading-relaxed"
                  >
                    {contactDetails.address}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#0F766E] dark:text-[#4DC9A0] mt-0.5 shrink-0" />
                <div className="flex flex-col gap-0.5">
                  <div className="text-foreground font-medium text-[14px]">
                    Phone &amp; WhatsApp
                  </div>
                  <a
                    href={`tel:${contactDetails.phone.replace(/\s+/g, "")}`}
                    className="text-primary-text hover:text-[#0587CA] dark:hover:text-[#06B6D4] transition-colors text-[14px]"
                  >
                    {contactDetails.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#0F766E] dark:text-[#4DC9A0] mt-0.5 shrink-0" />
                <div className="flex flex-col gap-0.5">
                  <div className="text-foreground font-medium text-[14px]">
                    Email Address
                  </div>
                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="text-primary-text hover:text-[#0587CA] dark:hover:text-[#06B6D4] transition-colors text-[14px]"
                  >
                    {contactDetails.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="border-t border-[#103A5E]/12 dark:border-[#5EC2F0]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] md:text-[14px] text-primary-text font-normal pt-6 pb-8">
          <p>
            © {new Date().getFullYear()} ZIO TECH LIMITED. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="hover:text-[#0587CA] dark:hover:text-[#06B6D4] transition-colors duration-200"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Custom ZIO TECH Glowing Typographic Watermark */}
      <div
        aria-hidden="true"
        className="relative w-full h-[130px] sm:h-[180px] md:h-[220px] lg:h-[260px] flex items-end justify-center select-none pointer-events-none overflow-hidden"
      >
        <div className="absolute inset-x-0 bottom-0 h-full bg-[radial-gradient(ellipse_75%_85%_at_50%_100%,rgba(5,135,202,0.12)_0%,rgba(6,182,212,0.05)_45%,transparent_80%)] dark:bg-[radial-gradient(ellipse_75%_85%_at_50%_100%,rgba(5,135,202,0.28)_0%,rgba(6,182,212,0.1)_45%,transparent_80%)]" />
        <span className="font-display font-extrabold tracking-[-0.04em] leading-[0.78] text-[20vw] sm:text-[18vw] lg:text-[210px] bg-gradient-to-b from-[#103A5E]/16 via-[#0587CA]/12 to-transparent dark:from-[#5EC2F0]/28 dark:via-[#0587CA]/18 dark:to-transparent bg-clip-text text-transparent translate-y-4">
          ZIO TECH
        </span>
      </div>
    </footer>
  );
}

export default Footer;
