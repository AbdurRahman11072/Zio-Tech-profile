export interface TeamMember {
  name: string;
  role: string;
  avatar: string;
  tags: string[];
}

export interface FeedbackMessage {
  name: string;
  avatar: string;
  time: string;
  text: string;
  mention?: string;
}

export const diverseTeamMembers: TeamMember[] = [
  {
    name: "Md. Isar Uddin",
    role: "Chief Executive Officer",
    avatar: "/zio/isar-uddin.png",
    tags: ["IT Audit", "Telecom Advisory"],
  },
  {
    name: "Sourav Podder",
    role: "Software Engineer",
    avatar: "/zio/sourav-podder.jpeg",
    tags: ["Cloud & DevOps", "Cybersecurity"],
  },
  {
    name: "Shakidul Islam Shakil",
    role: "Web Developer",
    avatar: "/zio/shakil.jpg",
    tags: ["Full-Stack Web", "eCommerce"],
  },
];

export const feedbackChatMessages: FeedbackMessage[] = [
  {
    name: "Md. Isar Uddin",
    avatar: "/zio/isar-uddin.png",
    time: "Sprint Check · 10:15 AM",
    text: "Is the ISO 27001 hardening & SSLCommerz webhook verification complete?",
  },
  {
    name: "Sourav Podder",
    avatar: "/zio/sourav-podder.jpeg",
    time: "10:18 AM",
    text: "CI/CD checks & RBAC tests passed—zero critical vulnerabilities ",
    mention: "@deploy-prod",
  },
  {
    name: "Shakidul Islam Shakil",
    avatar: "/zio/shakil.jpg",
    time: "10:21 AM",
    text: "Storefront checkout latency is under 1.1s. Ready for client demo.",
  },
];

export interface TechStackTile {
  name: string;
  category: string;
  short: string;
}

export const zioTechStackGrid: TechStackTile[] = [
  { name: "Node.js", category: "Runtime", short: "JS" },
  { name: "React", category: "Frontend", short: "RE" },
  { name: "AWS", category: "Cloud", short: "AWS" },
  { name: "MySQL", category: "Database", short: "SQL" },
  { name: "Docker", category: "DevOps", short: "DKR" },
  { name: "TypeScript", category: "Typed", short: "TS" },
  { name: "ISO 27001", category: "Security", short: "ISO" },
  { name: "OAuth/JWT", category: "API Auth", short: "JWT" },
];
