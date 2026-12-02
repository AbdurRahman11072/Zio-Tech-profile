export interface FooterLink {
  name: string;
  href: string;
}

export const quickLinks: FooterLink[] = [
  { name: "About Us", href: "#about" },
  { name: "Industries & Impact", href: "#industries" },
  { name: "Our Team", href: "#team" },
  { name: "Engineering Process", href: "#process" },
  { name: "Support FAQs", href: "/faqs" },
  { name: "Engineering Blog", href: "/blogs" },
  { name: "Careers", href: "/career" },
];

export const serviceLinks: FooterLink[] = [
  { name: "Custom Software & Web Dev", href: "#services" },
  { name: "eCommerce Development", href: "#services" },
  { name: "Cybersecurity & Compliance", href: "#services" },
  { name: "API Authentication", href: "#services" },
  { name: "Cloud & DevOps", href: "#services" },
  { name: "Telecom OSS/BSS Systems", href: "#industries" },
];

export const industryLinks: FooterLink[] = [
  { name: "Software / ITES", href: "#industries" },
  { name: "e-Commerce Platforms", href: "#industries" },
  { name: "Telecom Services", href: "#industries" },
];

export const legalLinks: FooterLink[] = [
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Terms of Service", href: "/terms" },
  { name: "Cookie Policy", href: "/cookies" },
];

export const certifications = ["ISO 9001", "ISO 27001", "CISA"] as const;

export const contactDetails = {
  company: "ZIO TECH LIMITED",
  tagline: "Technology Without Limits",
  phone: "+880 1704-020675",
  whatsappRaw: "8801704020675",
  email: "info@ziotechnology.net",
  address:
    "House No: 489 (4th Floor), Road No -32,\nMohakhali DOHS (New), Dhaka-1206, Bangladesh",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=ZIO+Tech+Limited+Mohakhali+DOHS+Dhaka",
  workingHours: "Sun - Thu · 09:30 AM -\n06:30 PM (GMT+6) · 24/7 NOC",
};
