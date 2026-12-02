import React from "react";
import type { Metadata } from "next";
import {
  CareerFamilySection,
  CareerPerksSection,
  CareerJoinTeamSection,
} from "@/components/sections/career";
import { FaqSection } from "@/components/sections/home/faq-section";
import { ClientTestimonialsSection } from "@/components/sections/home/client-testimonials-section";
import { SectionContainer } from "@/components/ui/section-container";
import { FooterBoundarySparks } from "@/components/ui/footer-boundary-sparks";
import { userService } from "@/services/user.service";

export const metadata: Metadata = {
  title: "Careers — Build the Future With Us",
  description:
    "Meet the engineers behind ZIO TECH LIMITED, explore our merit-driven engineering culture, and join our IT, telecom, and cybersecurity team in Dhaka.",
};

export default async function CareerPage() {
  const { leadership, team } = await userService.getCareerMembersWithFallback();

  return (
    <div className="relative min-h-screen w-full bg-background text-primary-text flex flex-col justify-between overflow-hidden">
      <CareerFamilySection initialLeadership={leadership} initialTeam={team} />
      <CareerPerksSection />

      <SectionContainer extendTopBorder={false} showTopBorder={false}>
        <FaqSection limit={6} showViewAll={true} />
      </SectionContainer>

      <SectionContainer extendTopBorder={false} showTopBorder={true}>
        <CareerJoinTeamSection />
      </SectionContainer>

      <ClientTestimonialsSection />
      <FooterBoundarySparks />
    </div>
  );
}
