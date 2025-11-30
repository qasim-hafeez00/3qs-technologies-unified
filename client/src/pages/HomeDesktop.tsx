import React from "react";
import { Link } from "wouter";
import { ContactSection } from "./sections/ContactSection";
import { FaqSection } from "./sections/FaqSection";
import { HeroTitleSection } from "./sections/HeroTitleSection";
import { MainLayoutSection } from "./sections/MainLayoutSection";
import { ServicesSection } from "./sections/ServicesSection";
import { TestimonialSection } from "./sections/TestimonialSection";
import { VideoSection } from "./sections/VideoSection";
import { UnifiedNavigation } from "@/components/UnifiedNavigation";
import { UnifiedFooter } from "@/components/UnifiedFooter";

export const HomeDesktop = (): JSX.Element => {
  return (
    <main className="bg-white w-full min-h-screen">
      <UnifiedNavigation />

  <HeroTitleSection />
      <VideoSection />

      <ServicesSection />

      <MainLayoutSection />

      <TestimonialSection />

      <FaqSection />

      <ContactSection />

      <UnifiedFooter />
    </main>
  );
};
