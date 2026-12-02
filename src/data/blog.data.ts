export interface BlogCardItem {
  id: string;
  slug: string;
  title: string;
  date: string;
  image: string;
  alt: string;
  category?: string;
}

export const DEFAULT_BLOGS: BlogCardItem[] = [
  {
    id: "zio-blog-1",
    slug: "5-key-cybersecurity-best-practices-every-scaling-saas-company-needs-in-2026",
    title:
      "5 Key Cybersecurity Best Practices Every Scaling SaaS Company Needs in 2026",
    date: "Jul 26, 2026",
    image: "/zio/blog-cyber.jpeg",
    alt: "5 Key Cybersecurity Best Practices Every Scaling SaaS Company Needs in 2026",
    category: "Cybersecurity",
  },
  {
    id: "zio-blog-2",
    slug: "local-payment-gateway-architecture-sslcommerz-bkash-nagad",
    title:
      "Engineering Resilient eCommerce Checkouts with SSLCommerz, bKash & Nagad",
    date: "Aug 14, 2026",
    image: "/zio/blog-ecommerce.svg",
    alt: "Engineering Resilient eCommerce Checkouts with SSLCommerz, bKash & Nagad",
    category: "eCommerce Engineering",
  },
  {
    id: "zio-blog-3",
    slug: "carrier-grade-telecom-cloud-redundancy-99-9-sla",
    title:
      "Architecting 99.9% Uptime Telecom & Cloud Infrastructure with Automated CI/CD",
    date: "Sep 02, 2026",
    image: "/zio/blog-cloud.svg",
    alt: "Architecting 99.9% Uptime Telecom & Cloud Infrastructure with Automated CI/CD",
    category: "Cloud & DevOps",
  },
];
