import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return [
      { source: "/blog", destination: "/blogs", permanent: true },
      { source: "/blog/:slug*", destination: "/blogs/:slug*", permanent: true },
      { source: "/careers", destination: "/career", permanent: true },
      { source: "/faq", destination: "/faqs", permanent: true },
      { source: "/resources/faq", destination: "/faqs", permanent: true },
      { source: "/resources/our-resources", destination: "/#team", permanent: false },
      { source: "/resources/recognitions", destination: "/#about", permanent: false },
      { source: "/team", destination: "/#team", permanent: true },
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/terms-of-service", destination: "/terms", permanent: true },
      { source: "/cookie-policy", destination: "/cookies", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ziotechnology.net",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "**.ziotechnology.net",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
