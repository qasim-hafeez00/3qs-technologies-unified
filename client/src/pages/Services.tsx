import React from "react";
import { CallToActionSection } from "./sections/CallToActionSection";
import { CompleteTechMarketingSection } from "./sections/CompleteTechMarketingSection";
import { DigitalMarketingSection } from "./sections/DigitalMarketingSection";
import { DigitalMarketingCardsSection } from "./sections/DigitalMarketingCardsSection";
import { SoftwareDevelopmentSection } from "./sections/SoftwareDevelopmentSection";
import { UIUXDesignSection } from "./sections/UIUXDesignSection";
import { TitleSection } from "./sections/TitleSection";
import { UnifiedNavigation } from "@/components/UnifiedNavigation";
import { UnifiedFooter } from "@/components/UnifiedFooter";

export const Services = (): JSX.Element => {
  return (
    <div className="bg-white w-full min-h-screen">
      <UnifiedNavigation />
      <CompleteTechMarketingSection />
      <TitleSection />
      <SoftwareDevelopmentSection />
      <DigitalMarketingSection />
      <DigitalMarketingCardsSection />
      <UIUXDesignSection />
      <CallToActionSection />
      <UnifiedFooter />
    </div>
  );
};
