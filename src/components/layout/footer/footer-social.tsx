import React from "react";
import Link from "next/link";
import { Mail, Globe, MapPin } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { contactDetails } from "@/data/footer.data";

export const socialLinks = [
  {
    name: "WhatsApp",
    href: `https://wa.me/${contactDetails.whatsappRaw}?text=${encodeURIComponent(
      "Hi! I would like to know more about ZIO TECH LIMITED."
    )}`,
    icon: <FaWhatsapp className="w-[18px] h-[18px]" />,
  },
  {
    name: "Email ZIO TECH",
    href: `mailto:${contactDetails.email}`,
    icon: <Mail className="w-[18px] h-[18px]" />,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/sourav-podder/",
    icon: (
      <svg className="w-[17px] h-[17px] fill-current" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
      </svg>
    ),
  },
  {
    name: "Website",
    href: "https://ziotechnology.net",
    icon: <Globe className="w-[18px] h-[18px]" />,
  },
  {
    name: "Dhaka Office Map",
    href: contactDetails.mapUrl,
    icon: <MapPin className="w-[18px] h-[18px]" />,
  },
];

interface FooterSocialProps {
  className?: string;
}

export function FooterSocial({ className = "" }: FooterSocialProps) {
  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 flex-wrap ${className}`}>
      {socialLinks.map((social) => (
        <Link
          key={social.name}
          href={social.href}
          aria-label={social.name}
          target={social.href.startsWith("mailto:") ? undefined : "_blank"}
          rel={social.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
          className="w-11 h-11 rounded-[14px] bg-white dark:bg-[#132338] border border-[#103A5E]/15 dark:border-[#5EC2F0]/18 text-[#103A5E] dark:text-slate-200 flex items-center justify-center transition-all duration-300 ease-out hover:bg-primary hover:text-white hover:border-[#0587CA] dark:hover:border-[#06B6D4] shadow-sm hover:shadow-[0_4px_18px_rgba(6,182,212,0.38)] hover:-translate-y-0.5 select-none shrink-0"
        >
          {social.icon}
        </Link>
      ))}
    </div>
  );
}

export default FooterSocial;
