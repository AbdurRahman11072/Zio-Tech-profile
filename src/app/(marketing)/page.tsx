import React from "react";
import {
  HeroSection,
  PartnerLogosSection,
  AboutIntroSection,
  ServicesShowcaseSection,
  FeaturedWorksSection,
  DesignProcessSection,
  EngagementFinderSection,
  AiPoweredDesignSection,
  WhyChooseUsSection,
  InteractiveOrbitCtaSection,
  TeamSpecialistsSection,
  FaqSection,
  ContactCtaSection,
  ClientTestimonialsSection,
  BlogInsightsSection,
} from "@/components/sections/home";
import { SectionContainer } from "@/components/ui/section-container";
import { DEFAULT_ABOUT_STATS } from "@/services/stats.service";

export default function MarketingPage() {
  return (
    <div className="relative min-h-screen w-full bg-background text-primary-text flex flex-col justify-between overflow-x-clip">
      {/* 1. Hero + Live Enterprise Infrastructure Telemetry & Ticker */}
      <HeroSection />

      {/* 2. Certifications, Clutch Recognition & Production Tech Stack */}
      <SectionContainer extendTopBorder={false}>
        <PartnerLogosSection />
      </SectionContainer>

      {/* 3. About ZIO TECH Manifesto + Animated Metrics + 2019-2026 Timeline */}
      <SectionContainer extendTopBorder={false}>
        <AboutIntroSection initialStats={DEFAULT_ABOUT_STATS} />
      </SectionContainer>

      {/* 4. Core Services Interactive Showcase (6 ZIO TECH Practices) */}
      <SectionContainer extendTopBorder={false}>
        <ServicesShowcaseSection />
      </SectionContainer>

      {/* 5. Core Industries & Impact ScrollStack (Software/ITES, e-Commerce, Telecom, Security) */}
      <FeaturedWorksSection />

      {/* 6. 6-Stage Agile & Security Delivery Process (GSAP Pinned Deck) */}
      <DesignProcessSection />

      {/* 7. Interactive Engagement Finder ("Tell us what you need" — replaces Creatibuz Pricing) */}
      <SectionContainer extendTopBorder={false}>
        <EngagementFinderSection />
      </SectionContainer>

      {/* 8. Enterprise Security & Cloud Architecture Circuit Hub */}
      <SectionContainer extendTopBorder={false}>
        <AiPoweredDesignSection />
      </SectionContainer>

      {/* 9. Why ZIO TECH? 8-Column Bento Grid */}
      <SectionContainer extendTopBorder={false}>
        <WhyChooseUsSection />
      </SectionContainer>

      {/* 10. Interactive Concentric Orbit Final CTA Banner */}
      <InteractiveOrbitCtaSection />

      {/* 11. ZIO TECH Leadership & Engineering Team */}
      <SectionContainer extendTopBorder={false}>
        <TeamSpecialistsSection />
      </SectionContainer>

      {/* 12. Support Center FAQs */}
      <SectionContainer extendTopBorder={false}>
        <FaqSection limit={6} showViewAll={true} />
      </SectionContainer>

      {/* 13. Consultation Contact Card (CEO + Dhaka Office + Accessible Scope Form) */}
      <SectionContainer extendTopBorder={false}>
        <ContactCtaSection />
      </SectionContainer>

      {/* 14. Client Testimonials 3D Coverflow */}
      <ClientTestimonialsSection />

      {/* 15. Engineering Blog Insights */}
      <SectionContainer extendTopBorder={false}>
        <BlogInsightsSection />
      </SectionContainer>
    </div>
  );
}
