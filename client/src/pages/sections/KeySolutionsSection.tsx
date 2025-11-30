import React from "react";
import { Button } from "@/components/ui/button";

export const KeySolutionsSection = (): JSX.Element => {
  return (
    <section 
      className="flex flex-col items-center bg-[#efefef] rounded"
      style={{
        display: 'flex',
        padding: '36px 0',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px',
        alignSelf: 'stretch'
      }}
    >
      <div className="flex flex-col items-center w-full max-w-[630px]">
        <h2 
          className="font-semibold text-black text-[32px] text-center leading-[48px]"
          style={{
            fontFamily: 'Roboto',
            fontSize: '32px',
            fontWeight: 600,
            lineHeight: '48px'
          }}
        >
          Ready to Transform Your Business?
        </h2>

        <p 
          className="font-medium text-black text-base text-center leading-6"
          style={{
            fontFamily: 'Roboto',
            fontSize: '16px',
            fontWeight: 500,
            lineHeight: '24px'
          }}
        >
          Schedule a free consultation to see how our industry-specific
          solutions can help your business grow and compete with larger
          enterprises.
        </p>

        <Button
          variant="outline"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-solid h-auto"
          style={{
            borderColor: '#0848c8',
            background: 'transparent',
            color: '#0848c8',
            fontFamily: 'Roboto',
            fontSize: '16px',
            fontWeight: 500,
            lineHeight: '24px'
          }}
        >
          <span className="font-medium text-[#0848c8] whitespace-nowrap">
            Schedule free consultation
          </span>
        </Button>
      </div>
    </section>
  );
};
