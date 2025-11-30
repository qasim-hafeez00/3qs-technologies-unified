import React from "react";

export const ConsultationFormSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-start gap-[9px] relative">
      <header className="flex w-full max-w-[411px] h-[53px] items-center justify-between relative">
        <img
          className="relative w-[53px] h-[54px]"
          alt="Group"
          src="/figmaAssets/group-9.png"
        />

        <div className="flex items-center gap-[29px] relative">
          <div className="flex items-center gap-[22px] relative flex-1">
            <div className="flex items-center justify-center">
              <h1 className="[font-family:'Roboto',Helvetica] font-medium text-black text-2xl tracking-[0] leading-9">
                Book Free Consultation
              </h1>
            </div>
          </div>
        </div>
      </header>

      <p className="w-full [font-family:'Roboto',Helvetica] font-normal text-black text-base tracking-[0] leading-6">
        Fill out the form below and we&#39;ll get back to you within 30 minutes
        during business hours.
      </p>
    </section>
  );
};
