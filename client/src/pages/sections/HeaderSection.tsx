import React from "react";

// About page header with properly centered content
export const HeaderSection = (): JSX.Element => {
  return (
    <section className="w-full flex justify-center py-6 sm:py-8 lg:py-16">
      <div className="flex flex-col items-center gap-4 sm:gap-6 lg:gap-[34px] max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="[font-family:'Roboto',Helvetica] font-medium text-2xl sm:text-3xl lg:text-[40px] text-center tracking-[0] leading-tight lg:leading-[48.0px]">
          <span className="text-black">Your </span>
          <span className="text-[#0848C8]">Trusted Partner</span>
          <span className="text-black"> in</span><br />
          <span className="text-black">Business Transformation</span>
        </h1>

        <p className="[font-family:'Roboto',Helvetica] font-normal text-black text-base sm:text-lg lg:text-xl text-center tracking-[0] leading-relaxed lg:leading-[30px]">
          We're not just another tech company. We're specialists who <br />
          understand the unique challenges of convenience stores, gas <br />
          stations, and home healthcare providers
        </p>
      </div>
    </section>
  );
};
