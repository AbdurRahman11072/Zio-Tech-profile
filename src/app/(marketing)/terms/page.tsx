import React from "react";
import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/sections/legal/legal-page-layout";
import { FooterBoundarySparks } from "@/components/ui/footer-boundary-sparks";
import { TERMS_SECTIONS } from "@/data/legal.data";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Review ZIO TECH LIMITED's Terms of Service covering IT consultancy, custom software, telecom engineering, intellectual property, and confidentiality.",
};

export default function TermsPage() {
  return (
    <div className="relative min-h-screen w-full bg-background text-primary-text flex flex-col justify-between overflow-x-clip">
      <LegalPageLayout
        badge="Legal & Compliance"
        title="Terms of"
        titleAccent="Service"
        subtitle="Review the engagement terms, intellectual property policies, and confidentiality commitments when partnering with ZIO TECH LIMITED."
        lastUpdated="2026"
        sections={TERMS_SECTIONS}
      />
      <FooterBoundarySparks />
    </div>
  );
}
