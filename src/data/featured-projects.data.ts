export interface ProjectMetric {
  value: string;
  label: string;
}

export interface FeaturedProject {
  id: string;
  slug: string;
  title: string;
  description: string;
  tag: string;
  bgColor: string;
  lightBgColor: string;
  accentColor: string;
  offerings: string[];
  stack: string[];
  telemetryTitle: string;
  telemetryStatus: string;
  telemetryBars: number[];
  metrics: ProjectMetric[];
}

export const cardBgColors = [
  "#091526", // Deep Navy
  "#081D2B", // Deep Ocean Teal
  "#0B172A", // Midnight Slate Navy
  "#0F152D", // Deep Enterprise Indigo
];

export const featuredProjects: FeaturedProject[] = [
  {
    id: "01",
    slug: "software-ites-engineering",
    bgColor: "#091526",
    lightBgColor: "#F0F6FC",
    accentColor: "#06B6D4",
    tag: "Software / ITES",
    title: "End-to-End Software Product Engineering & Dedicated ITES Platforms",
    description:
      "From MVP architecture to multi-tenant SaaS engineering and legacy modernization, we migrate Software & ITES platforms onto automated CI/CD pipelines with built-in security reviews—enabling engineering teams to ship faster without compromising reliability.",
    offerings: [
      "Custom Product Development",
      "SaaS Platform Engineering & Billing",
      "IT-Enabled Back-Office Support",
      "Legacy System Modernization",
    ],
    stack: ["Node.js", "React", "TypeScript", "CI/CD", "AWS"],
    telemetryTitle: "CI/CD Release Velocity & Automated QA Pipeline",
    telemetryStatus: "PIPELINE HEALTHY · AUTOMATED CHECKS ACTIVE",
    telemetryBars: [42, 56, 63, 74, 81, 89, 96],
    metrics: [
      { value: "35%", label: "Faster Release Cycles" },
      { value: "40+", label: "Active Client Teams" },
      { value: "100%", label: "Automated CI/CD Coverage" },
    ],
  },
  {
    id: "02",
    slug: "ecommerce-platforms",
    bgColor: "#081D2B",
    lightBgColor: "#EDF8F6",
    accentColor: "#4DC9A0",
    tag: "e-Commerce",
    title: "High-Conversion eCommerce Storefronts & Local Payment Ecosystems",
    description:
      "Storefronts, checkout flows, and inventory backends engineered to handle peak retail traffic and real transactions. We integrate SSLCommerz, bKash, Nagad, and card gateways with automated reconciliation, refund workflows, and frictionless UX.",
    offerings: [
      "Custom & Headless Storefronts",
      "SSLCommerz, bKash & Nagad Checkout",
      "Inventory & Order Management",
      "Analytics & Conversion Optimization",
    ],
    stack: ["Next.js", "Node.js", "MySQL", "SSLCommerz", "bKash / Nagad"],
    telemetryTitle: "Checkout Conversion & Payment Reconciliation Engine",
    telemetryStatus: "GATEWAYS LIVE · ZERO DROPPED TRANSACTIONS",
    telemetryBars: [48, 55, 68, 76, 84, 91, 95],
    metrics: [
      { value: "40%", label: "Lower Checkout Drop-Off" },
      { value: "4+", label: "Local & Card Gateways" },
      { value: "<1.2s", label: "Target Storefront LCP" },
    ],
  },
  {
    id: "03",
    slug: "telecom-oss-bss",
    bgColor: "#0B172A",
    lightBgColor: "#EFF4FA",
    accentColor: "#5EC2F0",
    tag: "Telecom Services",
    title: "Carrier-Grade Telecom Billing, OSS/BSS & Redundant Network Systems",
    description:
      "We architect the billing platforms, customer self-service portals, fraud detection workflows, and real-time network monitoring dashboards that keep telecom operators and ISPs online around the clock with multi-zone redundancy.",
    offerings: [
      "Telecom Billing & OSS/BSS Systems",
      "24/7 Network & Infrastructure Monitoring",
      "Customer Self-Service Portals",
      "Fraud Detection & Regulatory Compliance",
    ],
    stack: ["AWS Multi-AZ", "Docker", "Node.js", "MySQL Cluster", "24/7 NOC"],
    telemetryTitle: "Carrier-Grade Redundancy & Live NOC Telemetry",
    telemetryStatus: "ALL NODES REDUNDANT · SLA COMPLIANT",
    telemetryBars: [94, 98, 96, 99, 99, 98, 100],
    metrics: [
      { value: "99.9%", label: "Platform Uptime SLA" },
      { value: "24/7", label: "Monitored Infrastructure" },
      { value: "13+", label: "Enterprise Sectors Served" },
    ],
  },
  {
    id: "04",
    slug: "cybersecurity-api-compliance",
    bgColor: "#0F152D",
    lightBgColor: "#F2F3FC",
    accentColor: "#6366F1",
    tag: "Cybersecurity & API Auth",
    title: "ISO 27001-Aligned Security Audits, Malware Remediation & Zero-Trust APIs",
    description:
      "Security and compliance built into engineering from day one—not bolted on before launch. We deliver actionable IT audits, Shift-Left DevSecOps, JWT/OAuth2 API authentication with RBAC, TLS 1.3 / AES-256 encryption, and incident recovery.",
    offerings: [
      "IT Audits & Vulnerability Assessments",
      "Malware Removal & Server Hardening",
      "JWT, OAuth 2.0 & RBAC API Layers",
      "ISO 9001, ISO 27001 & CISA Advisory",
    ],
    stack: ["Zero-Trust (ZTNA)", "SAST / DAST", "JWT / RBAC", "TLS 1.3", "AES-256"],
    telemetryTitle: "Zero-Trust Security Posture & API Gateway Defense",
    telemetryStatus: "HARDENED · ISO 27001 CONTROLS VERIFIED",
    telemetryBars: [60, 72, 79, 86, 92, 97, 100],
    metrics: [
      { value: "ISO 27001", label: "Aligned Security Controls" },
      { value: "CISA", label: "Audit & Compliance Advisory" },
      { value: "Zero", label: "Unverified API Endpoints" },
    ],
  },
];
