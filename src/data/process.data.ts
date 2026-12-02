export type ProcessIconKey =
  | "search"
  | "shield"
  | "code"
  | "check"
  | "rocket"
  | "headset";

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  iconKey: ProcessIconKey;
}

export const processSteps: ProcessStep[] = [
  {
    step: "Step 01",
    title: "Discovery & Assessment",
    description:
      "Align on business objectives, technical requirements, security posture, and realistic sprint timelines.",
    iconKey: "search",
  },
  {
    step: "Step 02",
    title: "Architecture & Security",
    description:
      "System blueprint, database schema, RBAC & API auth design, and ISO 27001-aligned security controls.",
    iconKey: "shield",
  },
  {
    step: "Step 03",
    title: "Agile Sprint Engineering",
    description:
      "Short delivery cycles with working demos every sprint—clean, maintainable Node.js, React & cloud code.",
    iconKey: "code",
  },
  {
    step: "Step 04",
    title: "QA & Vulnerability Audit",
    description:
      "Automated testing, SAST/DAST security checks, payment gateway verification, and Core Web Vitals tuning.",
    iconKey: "check",
  },
  {
    step: "Step 05",
    title: "CI/CD Go-Live & Hardening",
    description:
      "Zero-downtime AWS & Docker rollout, SSL/TLS 1.3 hardening, API rate limiting, and complete documentation.",
    iconKey: "rocket",
  },
  {
    step: "Step 06",
    title: "24/7 Named Support",
    description:
      "Continuous monitoring, proactive security patching, and a named ZIO TECH team accountable after handover.",
    iconKey: "headset",
  },
];
