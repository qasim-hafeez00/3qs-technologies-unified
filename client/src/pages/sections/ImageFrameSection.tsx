import React from "react";
import { Button } from "@/components/ui/button";

export const ImageFrameSection = (): JSX.Element => {
  return (
    <section className="flex flex-col lg:flex-row justify-between items-center w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-8 sm:py-12 md:py-16 bg-white max-w-7xl mx-auto">
      {/* Left Section - Heading */}
              <div className="flex flex-col max-w-full lg:max-w-[560px] items-start gap-4 sm:gap-6 lg:gap-8 self-stretch w-full mb-8 lg:mb-0">
          <div className="flex flex-col items-start gap-4 sm:gap-6 self-stretch w-full">
            <h1 className="self-stretch font-roboto font-bold text-[#080C44] text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[52px] font-normal leading-tight lg:leading-[120%] text-center lg:text-left">
              Empowering Industries with AI and Digital Solutions
            </h1>
          </div>
        </div>

      {/* Right Section - Description and Buttons */}
      <div className="flex flex-col w-full lg:w-[528px] items-start gap-4 sm:gap-6">
        <p className="self-stretch font-roboto font-normal text-black text-sm sm:text-base leading-relaxed lg:leading-[150%] text-center lg:text-left">
          At 3QS Technologies, we specialize in cutting-edge AI software
          development and innovative digital marketing strategies tailored to
          your industry. Let us help you transform your business and enhance
          customer engagement.
        </p>

        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-4 w-full">
          <Button 
            className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded border border-solid h-auto w-full sm:w-auto text-sm sm:text-base"
            style={{
              padding: '12px 24px',
              borderRadius: '4px',
              border: '1px solid #0848C8',
              background: '#0848C8',
              color: 'white'
            }}
          >
            Book free consultation
          </Button>

          <Button
            variant="outline"
            className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded border border-solid h-auto w-full sm:w-auto text-sm sm:text-base"
            style={{
              padding: '12px 24px',
              borderRadius: '4px',
              border: '1px solid var(--Color-blue, #0848C8)',
              background: 'transparent',
              color: 'var(--Color-blue, #0848C8)'
            }}
          >
            About Us
          </Button>
        </div>
      </div>
    </section>
  );
};
