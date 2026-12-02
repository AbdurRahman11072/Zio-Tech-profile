import {
  Building2,
  Code2,
  Layers,
  Cpu,
  Users,
  BookOpen,
  Briefcase,
  type LucideIcon,
} from "lucide-react";

export interface NavLinkItem {
  name: string;
  href: string;
  desc: string;
  icon: LucideIcon;
}

export const navLinks: NavLinkItem[] = [
  {
    name: "About",
    href: "/#about",
    desc: "Founded in 2019 · Dedicated Engineering Teams",
    icon: Building2,
  },
  {
    name: "Services",
    href: "/#services",
    desc: "Web, eCommerce, Cybersecurity & API Auth",
    icon: Code2,
  },
  {
    name: "Industries",
    href: "/#industries",
    desc: "Software/ITES, e-Commerce & Telecom Impact",
    icon: Layers,
  },
  {
    name: "Process",
    href: "/#process",
    desc: "6-Stage Agile & ISO 27001 Delivery",
    icon: Cpu,
  },
  {
    name: "Team",
    href: "/#team",
    desc: "Meet the Engineers Behind ZIO TECH",
    icon: Users,
  },
  {
    name: "Blog",
    href: "/blogs",
    desc: "Insights on Cloud, Security & Modern Web",
    icon: BookOpen,
  },
  {
    name: "Careers",
    href: "/career",
    desc: "Build the Future With ZIO TECH",
    icon: Briefcase,
  },
];
