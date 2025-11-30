import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export const CardWrapperSection = (): JSX.Element => {
  return (
    <div className="flex flex-col items-start gap-4 sm:gap-5 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 w-full">
      <img
        className="w-full h-48 sm:h-56 lg:h-[303px] rounded-t-lg object-cover"
        alt="AI Software Development"
        src="/d55f5853648ef8966a1c82e0114058744cf79b9a.jpg"
      />

      <div className="flex flex-col items-start gap-4 sm:gap-5 p-4 sm:p-5 w-full">
        <div className="flex flex-col items-start w-full">
          <div className="flex flex-col items-center justify-center gap-6 sm:gap-8 mb-3 sm:mb-4">
            <h2 className="w-full [font-family:'Roboto',Helvetica] font-medium text-[#0848c8] text-lg sm:text-xl lg:text-2xl tracking-[0] leading-tight lg:leading-[33.4px] text-center">
              AI Software Development Tailored for Your Needs
            </h2>
          </div>

          <p className="w-full [font-family:'Roboto',Helvetica] font-normal text-black text-sm sm:text-base tracking-[0] leading-relaxed lg:leading-6">
            Our AI software development services are designed to meet the
            unique challenges of your industry.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between w-full gap-2 sm:gap-0">
          <span className="[font-family:'Roboto',Helvetica] font-normal text-[#343434] text-sm sm:text-base tracking-[0] leading-relaxed lg:leading-[22.2px] text-center sm:text-left">
            Sarah Chen . Dec 15, 2024
          </span>

          <span className="[font-family:'Roboto',Helvetica] font-semibold text-black text-sm sm:text-base tracking-[0] leading-relaxed lg:leading-[22.2px] cursor-pointer hover:underline text-center sm:text-right">
            Read More →
          </span>
        </div>
      </div>
    </div>
  );
};
