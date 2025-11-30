import React from "react";

export const TailoredAISolutionsSection = (): JSX.Element => {
  return (
    <section className="flex items-center justify-center w-full py-16 bg-white">
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-[1199px] px-8">
        {/* Left Section - Blurred Image */}
        <div className="flex-shrink-0 w-full md:w-1/2">
          <img
            className="w-full h-auto rounded-md"
            alt="Blurred image of a workspace with a blue cup"
            src="/placeholder-blurred-image.jpg"
          />
        </div>

        {/* Right Section - Text Content */}
        <div className="flex flex-col items-start gap-4 w-full md:w-1/2">
          <h2 
            className="text-[28px] font-bold text-[#000] leading-[139%]"
            style={{
              fontFamily: 'Roboto',
              fontSize: '28px',
              fontWeight: 500,
              lineHeight: '139%',
              color: '#000'
            }}
          >
            AI Software Development Tailored for Your Needs
          </h2>
          <p 
            className="text-base text-[#000] font-normal leading-[150%]"
            style={{
              fontFamily: 'Roboto',
              fontSize: '16px',
              fontWeight: 400,
              lineHeight: '150%',
              color: 'var(--Color-Scheme-1-Text, #000)'
            }}
          >
            Our AI software development services are designed to meet the unique challenges of your industry.
          </p>
        </div>
      </div>
    </section>
  );
};
