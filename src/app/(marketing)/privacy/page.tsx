import React from "react";
import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/sections/legal/legal-page-layout";
import { FooterBoundarySparks } from "@/components/ui/footer-boundary-sparks";
import { PRIVACY_SECTIONS } from "@/data/legal.data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how ZIO TECH LIMITED collects, processes, and safeguards client and visitor data in alignment with ISO 27001 security practices.",
};

export default function PrivacyPage() {
  return (
    <div className="relative min-h-screen w-full bg-background text-primary-text flex flex-col justify-between overflow-x-clip">
      <LegalPageLayout
        badge="Data Protection & ISO 27001 Alignment"
        title="Privacy"
        titleAccent="Policy"
        subtitle="Understand how ZIO TECH LIMITED collects, processes, and protects your business and personal information with strict security safeguards."
        lastUpdated="2026"
        sections={PRIVACY_SECTIONS}
      />
      <FooterBoundarySparks />
    </div>
  );
}
