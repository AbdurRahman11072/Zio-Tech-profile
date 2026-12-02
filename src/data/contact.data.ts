export const SERVICE_SCOPE_OPTIONS = [
  "Custom Software / Web",
  "eCommerce Platform",
  "Cybersecurity & Audit",
  "API Authentication",
  "Cloud & DevOps",
  "Telecom / Dedicated Team",
];

// Alias kept for compatibility with any existing imports
export const BUDGET_OPTIONS = SERVICE_SCOPE_OPTIONS;

export interface EngagementFinderOption {
  id: string;
  title: string;
  description: string;
  serviceLabel: string;
  scopeValue: string;
  iconKey: "code" | "shopping" | "shield" | "key";
}

export const ENGAGEMENT_FINDER_OPTIONS: EngagementFinderOption[] = [
  {
    id: "build-new",
    title: "Build something new",
    description:
      "A new platform, internal tool, or web application engineered from the ground up.",
    serviceLabel: "Custom Software Development",
    scopeValue: "Custom Software / Web",
    iconKey: "code",
  },
  {
    id: "grow-sales",
    title: "Launch or grow online sales",
    description:
      "An online store or marketplace with SSLCommerz, bKash, Nagad & conversion-ready checkout.",
    serviceLabel: "eCommerce Development",
    scopeValue: "eCommerce Platform",
    iconKey: "shopping",
  },
  {
    id: "strengthen-security",
    title: "Strengthen security",
    description:
      "Audit, remove malware, harden servers, and align with ISO 27001 & CISA standards.",
    serviceLabel: "Cybersecurity & Compliance",
    scopeValue: "Cybersecurity & Audit",
    iconKey: "shield",
  },
  {
    id: "connect-systems",
    title: "Connect & secure your systems",
    description:
      "Standards-based JWT, OAuth 2.0, RBAC & API gateways that hold up under real load.",
    serviceLabel: "API & Authentication",
    scopeValue: "API Authentication",
    iconKey: "key",
  },
];
