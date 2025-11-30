import { ClientSuccessSection } from "./sections/ClientSuccessSection";
import { HeaderSection } from "./sections/HeaderSection";
import { MissionVisionSection } from "./sections/MissionVisionSection";
import { CallToActionSection } from "./sections/CallToActionSection";
import { TitleWrapperSection } from "./sections/TitleWrapperSection";
import { UnifiedNavigation } from "@/components/UnifiedNavigation";
import { UnifiedFooter } from "@/components/UnifiedFooter";
import { WhatSetsUsApartSection } from "./sections/WhatSetsUsApartSection";

export const About = (): JSX.Element => {
  const statsData = [
    {
      icon: "/happy-clients-svg.svg",
      title: "Our 500+",
      subtitle: "Happy Clients",
    },
    {
      icon: "/years-experience.svg",
      title: "12+",
      subtitle: "Years Experience",
    },
    {
      icon: "/sucess-rate-svg.svg",
      title: "99.2%",
      subtitle: "Success Rate",
    },
    {
      icon: "/average-roi-svg.svg",
      title: "340%",
      subtitle: "Average ROI",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-white">
      <UnifiedNavigation />

      <HeaderSection />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 mb-6 sm:mb-8 lg:mb-10">
          <div className="rounded-lg">
            <MissionVisionSection />
          </div>

          <div className="rounded-lg">
            <ClientSuccessSection />
          </div>
        </div>
      </div>

      {/* Happy Clients Row - Moved above "What Sets Us Apart" */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8 lg:mb-10">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {statsData.map((stat, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center justify-center p-3 sm:p-4 lg:p-6 bg-[#F7F7F7] rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <img
                className="w-8 h-8 sm:w-10 sm:h-10 lg:w-[53px] lg:h-[54px] mb-2 sm:mb-3 lg:mb-4 flex-shrink-0"
                alt="Group"
                src={stat.icon}
              />

              <div className="flex flex-col items-center text-center">
                <div className="[font-family:'Roboto',Helvetica] font-medium text-[#0848c8] text-sm sm:text-lg lg:text-2xl leading-tight sm:leading-7 lg:leading-9 mb-1 lg:mb-2">
                  {stat.title}
                </div>
                <div className="[font-family:'Roboto',Helvetica] font-normal text-black text-xs sm:text-base lg:text-xl leading-tight sm:leading-6 lg:leading-[30px]">
                  {stat.subtitle}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <TitleWrapperSection />

      <WhatSetsUsApartSection />

      <CallToActionSection />

      <UnifiedFooter />
    </div>
  );
};
