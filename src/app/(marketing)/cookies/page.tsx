import React from "react";
import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/sections/legal/legal-page-layout";
import { FooterBoundarySparks } from "@/components/ui/footer-boundary-sparks";
import { COOKIES_SECTIONS } from "@/data/legal.data";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Learn how ZIO TECH LIMITED uses essential and diagnostic cookies on ziotechnology.net.",
};

export default function CookiesPage() {
  return (
    <div className="relative min-h-screen w-full bg-background text-primary-text flex flex-col justify-between overflow-x-clip">
      <LegalPageLayout
        badge="Cookies & Diagnostics"
        title="Cookie"
        titleAccent="Policy"
        subtitle="Learn how ZIO TECH LIMITED uses browser cookies strictly to ensure site stability, security, and responsive performance."
        lastUpdated="2026"
        sections={COOKIES_SECTIONS}
      />
      <FooterBoundarySparks />
    </div>
  );
}
