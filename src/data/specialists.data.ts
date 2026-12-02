export interface SocialLink {
  name: string;
  href: string;
  type: "facebook" | "linkedin" | "github" | "portfolio";
}

export interface SpecialistItem {
  id: string;
  name: string;
  role: string;
  specialty: string;
  image: string;
  bgTint: string;
  socials: SocialLink[];
}

export const DEFAULT_SPECIALISTS: SpecialistItem[] = [
  {
    id: "zio-ceo",
    name: "Md. Isar Uddin",
    role: "Chief Executive Officer",
    specialty: "IT Consultancy, Telecom Strategy & Enterprise Delivery",
    image: "/zio/isar-uddin.png",
    bgTint: "bg-[#0E243D]",
    socials: [
      { name: "Website", href: "https://ziotechnology.net", type: "portfolio" },
    ],
  },
  {
    id: "zio-swe",
    name: "Sourav Podder",
    role: "Software Engineer",
    specialty: "Cloud Architecture, DevSecOps & Cybersecurity",
    image: "/zio/sourav-podder.jpeg",
    bgTint: "bg-[#0B2A3A]",
    socials: [
      {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/sourav-podder/",
        type: "linkedin",
      },
      { name: "Website", href: "https://ziotechnology.net", type: "portfolio" },
    ],
  },
  {
    id: "zio-web",
    name: "Shakidul Islam Shakil",
    role: "Web Developer",
    specialty: "Full-Stack Web Apps, eCommerce & Payment Gateways",
    image: "/zio/shakil.jpg",
    bgTint: "bg-[#11243E]",
    socials: [
      { name: "Website", href: "https://ziotechnology.net", type: "portfolio" },
    ],
  },
];
