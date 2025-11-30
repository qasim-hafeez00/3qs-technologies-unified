import React from "react";

export const TitleWrapperSection = (): JSX.Element => {
  return (
    <section className="w-full flex justify-center py-6 sm:py-8 lg:py-16">
      <div className="flex flex-col items-center gap-4 sm:gap-6 lg:gap-[34px] max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="[font-family:'Roboto',Helvetica] font-medium text-black text-2xl sm:text-3xl lg:text-[40px] tracking-[0] leading-tight lg:leading-[48.0px] text-center">
          What Sets Us Apart
        </h2>

        <p className="[font-family:'Roboto',Helvetica] font-normal text-black text-base sm:text-lg lg:text-xl tracking-[0] leading-relaxed lg:leading-[30px] text-center">
          Our deep industry expertise and commitment to your success make<br />
          all the difference.
        </p>
      </div>
    </section>
  );
};
