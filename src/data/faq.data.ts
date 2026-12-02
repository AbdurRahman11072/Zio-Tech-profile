export interface FaqItem {
  id?: string;
  category?: string;
  question: string;
  answer: string;
}

export const DEFAULT_FAQS: FaqItem[] = [
  {
    id: "where-based",
    category: "General",
    question: "Where is ZIO TECH LIMITED based, and do you work with international clients?",
    answer:
      "ZIO TECH LIMITED is headquartered in Mohakhali DOHS (New), Dhaka-1206, Bangladesh. Since 2019, we have partnered with organizations across Bangladesh and globally, delivering remote dedicated engineering teams, cloud infrastructure, and cybersecurity advisory across multiple time zones.",
  },
  {
    id: "core-services",
    category: "Services & Process",
    question: "What core IT and telecommunications services does ZIO TECH provide?",
    answer:
      "Our core practice areas include Custom Software & Web Development (Node.js, React, MySQL), eCommerce Development with local and global payment gateways, Cybersecurity Audits & Compliance (ISO 9001, ISO 27001, CISA), API Authentication (JWT, OAuth 2.0, RBAC), Cloud & DevOps (AWS, Docker, CI/CD), and Telecom OSS/BSS systems.",
  },
  {
    id: "payment-gateways",
    category: "Services & Process",
    question: "Can you integrate local Bangladesh payment gateways into our eCommerce store?",
    answer:
      "Yes. We build storefronts and checkout architectures with SSLCommerz, bKash, Nagad, and international card gateways wired in from the start—complete with automated reconciliation, webhook verification, and refund flows.",
  },
  {
    id: "post-launch-support",
    category: "Support & Security",
    question: "What happens after our project goes live? Do you provide ongoing support?",
    answer:
      "We never disappear after handover. You get a named ZIO TECH engineering team providing 24/7 infrastructure monitoring, proactive security patching, SLA-backed uptime maintenance, and continuous feature iteration.",
  },
  {
    id: "security-compliance",
    category: "Support & Security",
    question: "How do you approach cybersecurity audits, malware removal, and compliance?",
    answer:
      "Security is engineered from day one rather than bolted on before launch. We perform vulnerability assessments, WordPress and custom application malware cleanup, server hardening, Shift-Left DevSecOps, and plain-language ISO 27001 & CISA compliance remediation.",
  },
  {
    id: "dedicated-teams",
    category: "Services & Process",
    question: "How does your Dedicated Software Team model differ from a staffing agency?",
    answer:
      "We are an engineering partner, not a temporary staffing agency. We assemble long-term software engineers, DevOps specialists, and QA engineers around your product roadmap who work as a direct extension of your internal team.",
  },
  {
    id: "how-to-start",
    category: "General",
    question: "How do I request a project scope, timeline, and quote?",
    answer:
      "Use our consultation form below or message us directly on WhatsApp (+880 1704-020675) or email info@ziotechnology.net. Share what you are building, and our technical leads will respond with concrete next steps, architecture options, timeline, and transparent cost estimates—not a generic sales pitch.",
  },
  {
    id: "industries-served",
    category: "General",
    question: "Which industries does ZIO TECH LIMITED specialize in?",
    answer:
      "We have deep domain experience across Software / ITES, e-Commerce & Retail Marketplaces, and Telecommunications (billing, OSS/BSS, network monitoring, and subscriber portals), with engagements spanning 13+ sectors.",
  },
  {
    id: "api-auth-standards",
    category: "Support & Security",
    question: "What standards do you follow for API Authentication and access control?",
    answer:
      "We implement industry-standard JWT and hardened session authentication, granular Role-Based Access Control (RBAC), third-party OAuth 2.0 / SSO integration, TLS 1.3 transport security, rate limiting, and thorough API documentation.",
  },
  {
    id: "sprint-process",
    category: "Services & Process",
    question: "How does your agile development workflow keep projects on track?",
    answer:
      "We work in short, transparent sprints: Discovery & Assessment, Architecture & Security Blueprint, Iterative Sprint Builds with working demos, Automated QA & Security Verification, CI/CD Deployment, and 24/7 Named Support.",
  },
  {
    id: "careers-culture",
    category: "Careers",
    question: "What is the engineering culture like at ZIO TECH LIMITED?",
    answer:
      "Our culture is built on High-Impact Innovation, Continuous Upskilling, and True Ownership. Engineers work with modern stacks (Node.js, React, AWS, Docker), enjoy flexible work-life integration, and grow within a 100% merit-driven environment.",
  },
  {
    id: "careers-apply",
    category: "Careers",
    question: "How can engineers or developers apply to join ZIO TECH LIMITED?",
    answer:
      "Even when specific roles are not publicly listed, we are always glad to meet strong software engineers, web developers, DevOps engineers, and cybersecurity specialists. Visit our Careers page or send your CV and portfolio to info@ziotechnology.net.",
  },
];
