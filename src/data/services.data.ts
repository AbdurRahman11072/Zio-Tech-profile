export type ServiceIconKey =
  | "code"
  | "shopping"
  | "shield"
  | "key"
  | "cloud"
  | "radio";

export interface ServiceItem {
  id: string;
  index: string;
  displayTitle: string;
  title: string;
  description: string;
  tags: string[];
  iconKey: ServiceIconKey;
  deliverables: string[];
  workflow: string[];
  stackBadge: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: "web-development",
    index: "01",
    displayTitle: "Custom Software & Web",
    title: "Custom Software & Web Development",
    description:
      "Web platforms and internal tools engineered on modern, maintainable stacks—from MVP builds to enterprise scale with Core Web Vitals optimization and long-term maintainability.",
    tags: [
      "Node.js & Express",
      "React & Next.js",
      "CMS & Admin Panels",
      "Core Web Vitals & SEO",
      "Ongoing Maintenance",
    ],
    iconKey: "code",
    deliverables: [
      "Custom Web Applications & SaaS Platforms",
      "Role-Based CMS & Enterprise Admin Panels",
      "Performance Engineering & Technical SEO",
      "Post-Launch Maintenance & SLA Support",
    ],
    workflow: ["01 Discovery", "02 Design & Build", "03 QA & Launch", "04 Support"],
    stackBadge: "Node.js · React · TypeScript · MySQL",
  },
  {
    id: "ecommerce-development",
    index: "02",
    displayTitle: "eCommerce Development",
    title: "eCommerce & Payment Platforms",
    description:
      "High-converting online storefronts, checkout architectures, and inventory systems wired with local and global payment gateways from day one to hold up under real traffic.",
    tags: [
      "Storefront Development",
      "SSLCommerz / bKash / Nagad",
      "Inventory & Orders",
      "Conversion Optimization",
      "Headless Commerce",
    ],
    iconKey: "shopping",
    deliverables: [
      "Custom & Headless Storefront Engineering",
      "SSLCommerz, bKash, Nagad & Card Reconciliation",
      "Inventory, Order & Refund Automation",
      "Checkout Speed & Conversion Optimization",
    ],
    workflow: ["01 Store Planning", "02 Build", "03 Testing", "04 Go Live"],
    stackBadge: "SSLCommerz · bKash · Nagad",
  },
  {
    id: "cyber-security",
    index: "03",
    displayTitle: "Cybersecurity & Compliance",
    title: "Cybersecurity Audits & Hardening",
    description:
      "Practical security engineering for real-world web applications and enterprise infrastructure—IT audits, vulnerability assessments, malware cleanup, and ISO 27001 / CISA advisory.",
    tags: [
      "Security Audits",
      "Vulnerability Assessment",
      "Malware Removal",
      "ISO 27001 & CISA",
      "Hardening & Monitoring",
    ],
    iconKey: "shield",
    deliverables: [
      "Comprehensive IT & Application Security Audits",
      "Vulnerability Assessment & Penetration Testing",
      "WordPress & Custom App Malware Removal",
      "Server Hardening & ISO 27001 / CISA Alignment",
    ],
    workflow: ["01 Assessment", "02 Remediation", "03 Verification", "04 Hardening"],
    stackBadge: "ISO 9001 · ISO 27001 · CISA",
  },
  {
    id: "api-authentication",
    index: "04",
    displayTitle: "API Authentication",
    title: "API Authentication & Access Security",
    description:
      "Secure, standards-based identity, authentication, and authorization layers designed to protect every enterprise integration point under real-world traffic load.",
    tags: [
      "JWT & Session Auth",
      "Role-Based Access (RBAC)",
      "OAuth 2.0 / SSO",
      "Rate Limiting",
      "API Hardening",
    ],
    iconKey: "key",
    deliverables: [
      "Token-Based (JWT) & Hardened Session Auth",
      "Granular Role-Based Access Control (RBAC)",
      "Third-Party OAuth & Enterprise SSO Integrations",
      "API Rate Limiting, Throttling & Documentation",
    ],
    workflow: ["01 Requirements", "02 Implementation", "03 Security Test", "04 Docs"],
    stackBadge: "OAuth 2.0 · JWT · RBAC · Zero-Trust",
  },
  {
    id: "cloud-devops",
    index: "05",
    displayTitle: "Cloud & DevOps",
    title: "Cloud Infrastructure & DevOps Engineering",
    description:
      "Resilient AWS cloud architectures, Docker containerization, automated CI/CD release pipelines, and 24/7 monitored infrastructure built for predictable uptime and rapid shipping.",
    tags: [
      "AWS Cloud",
      "Docker & Containers",
      "CI/CD Pipelines",
      "Cloud Migration",
      "24/7 Monitoring",
    ],
    iconKey: "cloud",
    deliverables: [
      "AWS Architecture & Zero-Downtime Cloud Migration",
      "Automated CI/CD Pipelines & Automated QA",
      "Docker Container Orchestration & Auto-Scaling",
      "24/7 Infrastructure Telemetry & Incident Alerting",
    ],
    workflow: ["01 Audit", "02 IaC Blueprint", "03 CI/CD Rollout", "04 24/7 NOC"],
    stackBadge: "AWS · Docker · CI/CD · 99.9% SLA",
  },
  {
    id: "telecom-systems",
    index: "06",
    displayTitle: "Telecom & Enterprise IT",
    title: "Telecom OSS/BSS & Dedicated Teams",
    description:
      "Carrier-grade billing platforms, network monitoring tools, customer self-service portals, and dedicated engineering squads that operate as a seamless extension of your company.",
    tags: [
      "Billing & OSS/BSS",
      "Network Monitoring",
      "Self-Service Portals",
      "Fraud & Compliance",
      "Dedicated Teams",
    ],
    iconKey: "radio",
    deliverables: [
      "Telecom Billing & OSS/BSS Core Modules",
      "Real-Time Network Redundancy & Monitoring",
      "Subscriber Self-Service Web & Mobile Portals",
      "Dedicated Long-Term Engineering Teams",
    ],
    workflow: ["01 Scope", "02 Architecture", "03 Redundant Build", "04 24/7 Ops"],
    stackBadge: "Carrier-Grade · OSS/BSS · Telecom",
  },
];
