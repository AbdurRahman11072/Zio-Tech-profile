import {
  ShieldCheck,
  GitBranch,
  KeyRound,
  Lock,
  CloudCog,
  FileCheck2,
  type LucideIcon,
} from "lucide-react";

export interface AiFeatureCardItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const leftAiFeatures: AiFeatureCardItem[] = [
  {
    id: "ztna",
    title: "Zero-Trust Architecture",
    description:
      "Verify every user, device, and service call before granting access—eliminating implicit trust across cloud and telecom networks.",
    icon: ShieldCheck,
  },
  {
    id: "devsecops",
    title: "Shift-Left DevSecOps",
    description:
      "Automated SAST/DAST scanning and dependency checks embedded directly into CI/CD pipelines before code reaches production.",
    icon: GitBranch,
  },
  {
    id: "rbac-auth",
    title: "RBAC & Token API Auth",
    description:
      "Standards-based JWT, OAuth 2.0, granular role-based access control, and rate limiting protecting every integration point.",
    icon: KeyRound,
  },
];

export const rightAiFeatures: AiFeatureCardItem[] = [
  {
    id: "encryption",
    title: "TLS 1.3 & AES-256 Security",
    description:
      "End-to-end encryption in transit and at rest safeguarding customer data, billing records, and eCommerce transactions.",
    icon: Lock,
  },
  {
    id: "cloud-redundancy",
    title: "99.9% Cloud Redundancy",
    description:
      "High-availability AWS and Docker architectures engineered with multi-zone failover and 24/7 monitored infrastructure.",
    icon: CloudCog,
  },
  {
    id: "compliance",
    title: "ISO 27001 & CISA Advisory",
    description:
      "Plain-language audit findings, remediation roadmaps, and compliance readiness aligned with ISO 9001, ISO 27001, and CISA.",
    icon: FileCheck2,
  },
];
