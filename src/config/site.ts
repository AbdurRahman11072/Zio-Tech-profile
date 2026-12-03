import type { Metadata, Viewport } from "next";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://ziotechnology.net";

export const siteViewport: Viewport = {
  themeColor: "#F7FAFC",
  width: "device-width",
  initialScale: 1,
};

export const siteMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ZIO TECH LIMITED | Technology Without Limits — IT, Telecom & Cybersecurity",
    template: "%s | ZIO TECH LIMITED",
  },
  description:
    "ZIO TECH LIMITED delivers secure, resilient, and integrated IT and telecommunications solutions—from custom software and eCommerce to cloud infrastructure, API authentication, and ISO 27001-aligned cybersecurity.",
  keywords: [
    "ZIO TECH LIMITED",
    "Zio Technology",
    "IT Services & Consultancy Bangladesh",
    "Telecom OSS BSS Solutions",
    "Custom Software Development Dhaka",
    "eCommerce Development SSLCommerz bKash Nagad",
    "Cybersecurity Audit ISO 27001 CISA",
    "API Authentication JWT RBAC",
    "Cloud and DevOps Engineering",
    "Dedicated Software Engineering Teams",
  ],
  authors: [{ name: "ZIO TECH LIMITED", url: siteUrl }],
  creator: "ZIO TECH LIMITED",
  publisher: "ZIO TECH LIMITED",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: [
      { url: "/zio/ziotech-favicon.svg?v=2", type: "image/svg+xml" },
      { url: "/favicon-48x48.png?v=2", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png?v=2", sizes: "96x96", type: "image/png" },
      { url: "/favicon.ico?v=2", sizes: "48x48 32x32 16x16" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: [{ url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "ZIO TECH LIMITED | Technology Without Limits",
    description:
      "Your trusted IT and telecom partner enabling secure, scalable business growth—custom software, eCommerce, cloud infrastructure, API authentication, and cybersecurity.",
    siteName: "ZIO TECH LIMITED",
    images: [
      {
        url: "/zio/ziotech-logo.svg",
        width: 1200,
        height: 630,
        alt: "ZIO TECH LIMITED - Technology Without Limits",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZIO TECH LIMITED | Technology Without Limits",
    description:
      "Secure, resilient IT and telecommunications solutions—custom software, eCommerce, cloud & DevOps, API authentication, and cybersecurity audits.",
    images: ["/zio/ziotech-logo.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "ZIO TECH LIMITED",
      slogan: "Technology Without Limits",
      foundingDate: "2019",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        "@id": `${siteUrl}/#logo`,
        url: `${siteUrl}/zio/ziotech-logo.svg`,
        caption: "ZIO TECH LIMITED Logo",
      },
      description:
        "Empowering organizations with end-to-end IT audit, advisory, software engineering, telecom systems, security, and managed services.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "House No: 489 (4th Floor), Road No -32, Mohakhali DOHS (New)",
        addressLocality: "Dhaka",
        postalCode: "1206",
        addressCountry: "BD",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: "+880-1704-020675",
        email: "info@ziotechnology.net",
        availableLanguage: ["English", "Bengali"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "ZIO TECH LIMITED",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      inLanguage: "en-US",
    },
  ],
};
