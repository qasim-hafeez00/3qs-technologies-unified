import React from "react";

export const PageTitleSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-center justify-center py-12 sm:py-16 md:py-20 bg-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      <div className="flex flex-col items-center gap-6 sm:gap-8 max-w-full sm:max-w-lg md:max-w-2xl lg:max-w-3xl xl:max-w-4xl">
        <div className="flex flex-col items-center gap-4 w-full">
          <h1 className="w-full font-roboto font-medium text-2xl sm:text-3xl md:text-4xl lg:text-[40px] text-center leading-tight lg:leading-[48px]">
            <span className="text-black">Tailored Solutions for Your</span>
            <br />
            <span className="text-[#0848c8]">Industry Needs</span>
          </h1>
        </div>

        <div className="flex flex-col items-center gap-4 sm:gap-6 w-full">
          <p className="w-full font-roboto font-normal text-black text-base sm:text-lg md:text-xl text-center leading-relaxed lg:leading-[30px] max-w-full sm:max-w-md md:max-w-lg lg:max-w-xl">
            Our services are specifically designed for specific industries .
            Experience enhanced efficiency and customer engagement with our
            tailored offerings.
          </p>
        </div>
      </div>
    </section>
  );
};
