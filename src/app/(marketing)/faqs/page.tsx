import React from "react";
import type { Metadata } from "next";
import { FaqPageContent } from "@/components/sections/faq";
import { ContactCtaSection } from "@/components/sections/home/contact-cta-section";
import { ClientTestimonialsSection } from "@/components/sections/home/client-testimonials-section";
import { SectionContainer } from "@/components/ui/section-container";
import { FooterBoundarySparks } from "@/components/ui/footer-boundary-sparks";

export const metadata: Metadata = {
  title: "Support Center — Frequently Asked Questions",
  description:
    "Find answers to common questions about ZIO TECH LIMITED's custom software, eCommerce payment gateways, ISO 27001 cybersecurity audits, telecom systems, and 24/7 support.",
};

export default function FaqPage() {
  return (
    <div className="relative min-h-screen w-full bg-background text-primary-text flex flex-col justify-between overflow-x-clip">
      <FaqPageContent />

      <SectionContainer extendTopBorder={false} showTopBorder={true}>
        <ContactCtaSection />
      </SectionContainer>

      <ClientTestimonialsSection />
      <FooterBoundarySparks />
    </div>
  );
}
