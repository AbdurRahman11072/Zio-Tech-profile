import React from "react";
import { LegalSection } from "@/components/sections/legal/legal-page-layout";

export const COOKIES_SECTIONS: LegalSection[] = [
  {
    id: "what-are-cookies",
    title: "What Are Cookies & Local Storage Technologies?",
    content: (
      <>
        <p>
          Cookies are small text files stored on your device by websites you visit to preserve session stability, remember interface preferences, and provide aggregate performance insights.
        </p>
        <p>
          ZIO TECH LIMITED (&quot;ZIO TECH&quot;, &quot;we&quot;, &quot;us&quot;) utilizes cookies and similar browser storage strictly to ensure website reliability, protect security sessions, and enhance your browsing experience on ziotechnology.net.
        </p>
      </>
    ),
  },
  {
    id: "cookie-categories",
    title: "Categories of Cookies We Deploy",
    content: (
      <>
        <p>We organize cookies used on ziotechnology.net into three transparent categories:</p>
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[#F4F8FC] dark:bg-white/[0.04] border border-[#103A5E]/12 dark:border-white/10">
            <h4 className="text-foreground font-semibold text-sm mb-1">1. Strictly Necessary Cookies (Essential)</h4>
            <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300">
              Required for core site navigation, secure form submissions, security protections, and interactive interface states. Disabling these may impact site functionality.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#F4F8FC] dark:bg-white/[0.04] border border-[#103A5E]/12 dark:border-white/10">
            <h4 className="text-foreground font-semibold text-sm mb-1">2. Performance &amp; Diagnostic Cookies</h4>
            <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300">
              Collect aggregate, non-personally identifiable telemetry regarding page load speeds, Core Web Vitals, and navigation paths so our engineering team can maintain fast, resilient web performance.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#F4F8FC] dark:bg-white/[0.04] border border-[#103A5E]/12 dark:border-white/10">
            <h4 className="text-foreground font-semibold text-sm mb-1">3. Preference &amp; Functionality Cookies</h4>
            <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300">
              Remember helpful interface selections such as your light/dark color-scheme preference, FAQ category filters, or blog search preferences across visits.
            </p>
          </div>
        </div>
      </>
    ),
  },
  {
    id: "managing-cookies",
    title: "Managing or Disabling Cookies",
    content: (
      <>
        <p>
          You may accept, restrict, or clear cookies at any time using your web browser settings. We do not deploy intrusive third-party behavioral ad-tracking networks on ziotechnology.net.
        </p>
        <p>
          If you have any questions regarding this Cookie Policy, please reach us at{" "}
          <a href="mailto:info@ziotechnology.net" className="text-[#0369A1] dark:text-[#06B6D4] hover:underline">
            info@ziotechnology.net
          </a>.
        </p>
      </>
    ),
  },
];

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "overview",
    title: "Privacy Commitment & Data Controller",
    content: (
      <>
        <p>
          At ZIO TECH LIMITED, protecting your organizational and personal data is foundational to everything we engineer. This Privacy Policy describes how we collect, use, store, and safeguard information when you visit ziotechnology.net, submit a consultation inquiry, or engage our IT, telecom, software, or cybersecurity services.
        </p>
        <p>
          ZIO TECH LIMITED (House No: 489, 4th Floor, Road No -32, Mohakhali DOHS (New), Dhaka-1206, Bangladesh) operates as the data controller for inquiries submitted through our digital channels, following ISO 27001-aligned security controls.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    content: (
      <>
        <p>We collect only the information needed to scope solutions, respond to inquiries, and deliver contracted services:</p>
        <ul className="list-disc pl-5 space-y-2 text-[#334155] dark:text-slate-300">
          <li>
            <strong className="text-foreground">Contact Details:</strong> Full name, business email address, phone or WhatsApp number, and organization name provided via our consultation form or direct messages.
          </li>
          <li>
            <strong className="text-foreground">Project &amp; Technical Requirements:</strong> Architecture goals, service categories, security audit scope, and timelines shared during discovery.
          </li>
          <li>
            <strong className="text-foreground">Technical Diagnostics:</strong> Standard server logs and anonymized browser/performance metadata used to safeguard infrastructure against abuse.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use-data",
    title: "How We Use Your Information",
    content: (
      <>
        <ul className="list-disc pl-5 space-y-2 text-[#334155] dark:text-slate-300">
          <li>Responding to consultation requests with scoped technical approaches, timelines, and proposals.</li>
          <li>Delivering contracted software engineering, eCommerce, telecom, cloud, and cybersecurity services.</li>
          <li>Providing 24/7 post-launch infrastructure monitoring, patching, and SLA-backed support.</li>
          <li>Maintaining system integrity, preventing unauthorized access, and meeting legal obligations.</li>
        </ul>
        <p className="text-foreground font-medium">
          ZIO TECH LIMITED never sells, rents, or trades client or visitor data to third-party brokers.
        </p>
      </>
    ),
  },
  {
    id: "data-security",
    title: "ISO 27001-Aligned Data Security & Retention",
    content: (
      <>
        <p>
          We implement defense-in-depth technical safeguards including TLS 1.3 encryption in transit, AES-256 encryption at rest, strict Role-Based Access Control (RBAC), and regular security reviews aligned with ISO 9001, ISO 27001, and CISA standards.
        </p>
        <p>
          To request access, correction, or deletion of your personal data, contact{" "}
          <a href="mailto:info@ziotechnology.net" className="text-[#0369A1] dark:text-[#06B6D4] hover:underline">
            info@ziotechnology.net
          </a>{" "}
          or call <span className="text-foreground font-medium">+880 1704-020675</span>.
        </p>
      </>
    ),
  },
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "acceptance",
    title: "Agreement & Acceptance of Terms",
    content: (
      <>
        <p>
          Welcome to ZIO TECH LIMITED (&quot;ZIO TECH&quot;, &quot;Company&quot;, &quot;we&quot;, or &quot;our&quot;). These Terms of Service govern your use of ziotechnology.net and our professional IT consultancy, custom software development, eCommerce engineering, telecom systems, cloud/DevOps, API authentication, and cybersecurity services.
        </p>
        <p>
          By accessing our website or executing a Statement of Work (SOW) or Master Services Agreement (MSA) with ZIO TECH LIMITED, you agree to comply with these Terms.
        </p>
      </>
    ),
  },
  {
    id: "scope-of-services",
    title: "Scope of Services & Dedicated Teams",
    content: (
      <>
        <p>
          All deliverables, security audit scopes, uptime SLAs, sprint milestones, and dedicated engineering team allocations are governed by the signed project proposal or Master Services Agreement specific to each client engagement.
        </p>
        <p>
          Third-party payment gateways (such as SSLCommerz, bKash, Nagad, and card networks) and cloud providers (such as AWS) remain subject to their respective provider terms and availability guarantees.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property & Client Ownership",
    content: (
      <>
        <p className="text-foreground font-medium">
          Upon full settlement of agreed engagement milestones, intellectual property rights for bespoke custom source code and project deliverables engineered specifically for the Client transfer to the Client as outlined in the executed SOW.
        </p>
        <p>
          ZIO TECH LIMITED retains ownership of pre-existing internal libraries, reusable frameworks, and audit methodologies utilized during delivery.
        </p>
      </>
    ),
  },
  {
    id: "confidentiality",
    title: "Confidentiality, Security & Governing Law",
    content: (
      <>
        <p>
          ZIO TECH LIMITED handles all client architectures, credentials, vulnerability findings, and proprietary business data under strict confidentiality and mutual Non-Disclosure Agreements (NDAs).
        </p>
        <p>
          For questions regarding these Terms of Service, contact our Dhaka office at{" "}
          <a href="mailto:info@ziotechnology.net" className="text-[#0369A1] dark:text-[#06B6D4] hover:underline">
            info@ziotechnology.net
          </a>.
        </p>
      </>
    ),
  },
];
