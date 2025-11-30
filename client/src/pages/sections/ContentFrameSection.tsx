import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const ContentFrameSection = (): JSX.Element => {
  const filterCategories = [
    {
      label: "All",
      count: 3,
      isActive: true,
    },
    {
      label: "Convenience Stores",
      count: 1,
      isActive: false,
    },
    {
      label: "Convenience Stores + Gas Station",
      count: 1,
      isActive: false,
    },
    {
      label: "Home Healthcare",
      count: 1,
      isActive: false,
    },
  ];

  return (
    <div className="w-full flex justify-center py-6 sm:py-8">
      <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-[13px] w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        {filterCategories.map((category, index) => (
          <Button
            key={index}
            variant="outline"
            className={`w-full sm:w-auto h-auto flex items-center justify-between p-2.5 sm:p-3 relative ${
              category.isActive ? "bg-[#fbfbfb]" : "bg-white"
            } rounded border border-solid border-black hover:bg-[#fbfbfb] transition-colors duration-200`}
          >
            <span className="[font-family:'Roboto',Helvetica] font-normal text-black text-sm sm:text-base lg:text-xl text-center tracking-[0] leading-relaxed lg:leading-[30px] whitespace-nowrap">
              {category.label}
            </span>

            <Badge
              variant="secondary"
              className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] bg-[#d9d9d9] rounded-full flex items-center justify-center p-0 ml-2 flex-shrink-0"
            >
              <span className="[font-family:'Roboto',Helvetica] font-medium text-black text-xs text-center tracking-[0] leading-[18px]">
                {category.count}
              </span>
            </Badge>
          </Button>
        ))}
      </div>
    </div>
  );
};
