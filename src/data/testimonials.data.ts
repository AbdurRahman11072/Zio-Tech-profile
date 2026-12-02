import { Review } from "@/services/review.service";

export const DEFAULT_REVIEWS: Review[] = [
  {
    id: "zio-rev-1",
    reviewText:
      "“The team shipped in weeks what our last vendor quoted six months for, without cutting corners on security review.”",
    rating: 5,
    satisfactionRate: "Software / ITES Engagement",
    clientId: "zio-c1",
    createdAt: "",
    updatedAt: "",
    stats: [
      { value: "35%", label: "Faster Release Cycles" },
      { value: "CI/CD", label: "Automated Testing Pipeline" },
    ],
    client: {
      id: "zio-c1",
      name: "IT Director",
      email: "client@software-ites.example",
      role: "Software / ITES Enterprise Client",
      initials: "I",
    },
  },
  {
    id: "zio-rev-2",
    reviewText:
      "“Checkout performance and support responsiveness both improved noticeably after the handover — and stayed that way.”",
    rating: 5,
    satisfactionRate: "e-Commerce Engagement",
    clientId: "zio-c2",
    createdAt: "",
    updatedAt: "",
    stats: [
      { value: "40%", label: "Reduction In Checkout Drop-Off" },
      { value: "24/7", label: "Post-Handover Named Support" },
    ],
    client: {
      id: "zio-c2",
      name: "Operations Lead",
      email: "client@ecommerce.example",
      role: "e-Commerce Platform Client",
      initials: "O",
    },
  },
  {
    id: "zio-rev-3",
    reviewText:
      "“What stood out was the compliance work — they explained every finding in plain language, not just a report to file away.”",
    rating: 5,
    satisfactionRate: "Telecom Engagement",
    clientId: "zio-c3",
    createdAt: "",
    updatedAt: "",
    stats: [
      { value: "99.9%", label: "Redundant Platform Uptime" },
      { value: "ISO 27001", label: "Compliance & Security Audit" },
    ],
    client: {
      id: "zio-c3",
      name: "Head of Infrastructure",
      email: "client@telecom.example",
      role: "Telecom Infrastructure Client",
      initials: "H",
    },
  },
];
