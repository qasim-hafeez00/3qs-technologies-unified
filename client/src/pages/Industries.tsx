import React, { useEffect } from "react";
import { IndustrySolutionsSection } from "./sections/IndustrySolutionsSection";
import { PageTitleSection } from "./sections/PageTitleSection";
import { ServiceDetailsSection } from "./sections/ServiceDetailsSection";
import { SolutionsOverviewSection } from "./sections/SolutionsOverviewSection";
import { CallToActionSection } from "./sections/CallToActionSection";
import { UnifiedNavigation } from "@/components/UnifiedNavigation";
import { UnifiedFooter } from "@/components/UnifiedFooter";

export const Industries = (): JSX.Element => {
  useEffect(() => {
    // Scroll to section if hash is present in URL
    const hash = window.location.hash;
    if (hash) {
      // Use setTimeout to ensure the DOM is fully rendered
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  }, []);

  return (
    <div className="bg-[#ffffff] flex flex-col items-center w-full min-h-screen">
      <div className="bg-[#ffffff] w-full max-w-[1440px] flex flex-col">
        <UnifiedNavigation />
        <PageTitleSection />
        <ServiceDetailsSection />
        <IndustrySolutionsSection />
        <SolutionsOverviewSection />
      </div>
      <CallToActionSection />
      <UnifiedFooter />
    </div>
  );
};
