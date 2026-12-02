import {
  FounderMember,
  CareerTeamMember,
  JobOpening,
  EmployeeBenefit,
} from "@/types/career.types";

export const LEADERSHIP_TEAM: FounderMember[] = [
  {
    id: "zio-member-1",
    name: "Md. Isar Uddin",
    role: "Chief Executive Officer",
    image: "/zio/isar-uddin.png",
    badgeIcon: "/zio/ziotech-icon-dark.svg",
    badgeAlt: "ZIO TECH LIMITED Symbol",
  },
];

export const STUDIO_TEAM_MEMBERS: CareerTeamMember[] = [
  {
    id: "zio-member-2",
    name: "Sourav Podder",
    role: "Software Engineer",
    department: "Engineering",
    image: "/zio/sourav-podder.jpeg",
  },
  {
    id: "zio-member-3",
    name: "Shakidul Islam Shakil",
    role: "Web Developer",
    department: "Engineering",
    image: "/zio/shakil.jpg",
  },
];

export const CAREER_OPENINGS: JobOpening[] = [
  {
    id: "zio-role-1",
    title: "Full-Stack Software Engineer (Node.js / React)",
    department: "Engineering",
    location: "Dhaka (Mohakhali DOHS) / Hybrid",
    type: "Full-Time · Talent Pool",
    experience: "2+ Years",
  },
  {
    id: "zio-role-2",
    title: "Cloud & DevOps Engineer (AWS / Docker)",
    department: "Engineering",
    location: "Dhaka / Remote",
    type: "Full-Time · Talent Pool",
    experience: "2+ Years",
  },
  {
    id: "zio-role-3",
    title: "Cybersecurity & IT Audit Specialist",
    department: "Engineering",
    location: "Dhaka (Mohakhali DOHS)",
    type: "Full-Time · Talent Pool",
    experience: "2+ Years",
  },
];

export const EMPLOYEE_BENEFITS: EmployeeBenefit[] = [
  {
    id: "zio-benefit-1",
    title: "High-Impact Innovation",
    description:
      "Build real production software, eCommerce ecosystems, telecom platforms, and enterprise security systems used by organizations across Bangladesh and globally.",
    iconName: "performance",
  },
  {
    id: "zio-benefit-2",
    title: "Continuous Upskilling",
    description:
      "Grow your expertise across AWS cloud architecture, ISO 27001 security standards, DevSecOps, and modern engineering practices with peer mentorship.",
    iconName: "bonus",
  },
  {
    id: "zio-benefit-3",
    title: "True Ownership",
    description:
      "No red tape or endless bureaucracy—own architecture decisions, ship working demos every sprint, and see your engineering impact directly in production.",
    iconName: "health",
  },
  {
    id: "zio-benefit-4",
    title: "Flexible Work-Life Integration",
    description:
      "We respect deep engineering focus and personal balance with collaborative, flexible schedules built around sustainable high performance.",
    iconName: "remote",
  },
  {
    id: "zio-benefit-5",
    title: "Modern Cutting-Edge Stack",
    description:
      "Work daily with Node.js, React, Next.js, TypeScript, MySQL, AWS, Docker, CI/CD pipelines, and Zero-Trust API authentication architectures.",
    iconName: "fund",
  },
  {
    id: "zio-benefit-6",
    title: "100% Growth & Merit Culture",
    description:
      "Advancement and recognition at ZIO TECH LIMITED are driven purely by engineering craft, ownership, reliability, and measurable client outcomes.",
    iconName: "leave",
  },
];
