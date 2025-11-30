import React from "react";

export const FrameContainerSection = (): JSX.Element => {
  const statistics = [
    {
      percentage: "75%",
      description: "Client satisfaction rate exceeding\nindustry standards.",
    },
    {
      percentage: "100%",
      description: "Successful project delivery on time\nand within budget.",
    },
  ];

  return (
    <section className="flex w-full items-start gap-20 relative">
      <div className="flex flex-col w-[530px] items-start gap-4 relative">
        <h1 className="w-full font-bold text-[#efe9e9] text-[40px] leading-[48px] [font-family:'Roboto',Helvetica] tracking-[0]">
          Transforming Industries with AI Solutions
        </h1>
      </div>

      <div className="flex-1 flex flex-col gap-6">
        <p className="text-[#efe9e9] font-text-regular-normal font-[number:var(--text-regular-normal-font-weight)] text-[length:var(--text-regular-normal-font-size)] tracking-[var(--text-regular-normal-letter-spacing)] leading-[var(--text-regular-normal-line-height)] [font-style:var(--text-regular-normal-font-style)]">
          At 3QS Technologies, we empower businesses through innovative AI
          software and digital marketing strategies. Our tailored solutions
          drive growth and enhance customer engagement across various sectors.
        </p>

        <div className="flex gap-[275px] mt-8">
          {statistics.map((stat, index) => (
            <div key={index} className="flex flex-col gap-3">
              <div className="[font-family:'Roboto',Helvetica] font-black text-white text-[32px] tracking-[0] leading-[48px]">
                {stat.percentage}
              </div>
              <div className="font-text-regular-normal font-[number:var(--text-regular-normal-font-weight)] text-white text-[length:var(--text-regular-normal-font-size)] tracking-[var(--text-regular-normal-letter-spacing)] leading-[var(--text-regular-normal-line-height)] [font-style:var(--text-regular-normal-font-style)] whitespace-pre-line">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
