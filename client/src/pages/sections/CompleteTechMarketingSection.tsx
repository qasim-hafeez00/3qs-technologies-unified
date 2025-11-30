import React from "react";

// Main section with two-line heading and three-line description
export const CompleteTechMarketingSection = (): JSX.Element => {
  return (
    <div className="w-full flex justify-center pt-8 sm:pt-12 md:pt-16 pb-4 sm:pb-6 md:pb-8 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      <div className="flex flex-col items-start gap-6 sm:gap-8 lg:gap-[34px] w-full max-w-full sm:max-w-lg md:max-w-2xl lg:max-w-3xl xl:max-w-4xl">
        <div className="w-full">
          <div className="font-roboto font-medium text-2xl sm:text-3xl md:text-4xl lg:text-[40px] leading-tight lg:leading-[120%] text-center text-black">
            Complete Tech &
          </div>
          <div className="font-roboto font-medium text-2xl sm:text-3xl md:text-4xl lg:text-[40px] leading-tight lg:leading-[120%] text-center text-[#0848C8]">
            Marketing Solutions
          </div>
        </div>
        <p className="font-roboto font-normal text-base sm:text-lg md:text-xl lg:text-[20px] leading-relaxed lg:leading-[150%] text-center text-black w-full">
          From custom software development to data-driven marketing<br />
          campaigns, we provide everything your business needs to compete<br />
          and thrive in the digital age.
        </p>
      </div>
    </div>
  );
};
