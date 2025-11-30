// Mission card - content moved 4px higher without centering
export const MissionVisionSection = (): JSX.Element => {
  const missionItems = [
    "Make advanced technology accessible to everyday businesses",
    "Deliver measurable ROI within the first 6 months",
    "Provide ongoing support and partnership",
  ];

  return (
  <section className="flex flex-col w-full items-start justify-center gap-6 sm:gap-8 lg:gap-[30px] relative bg-[#F7F7F7] rounded-lg shadow-sm py-6 sm:py-8 px-6 sm:px-8 min-h-[340px] sm:min-h-[390px] lg:min-h-[440px]">
      <div className="flex flex-col items-start gap-4 sm:gap-5 relative self-stretch w-full">
        <div className="flex items-start justify-start gap-5 sm:gap-[20px] relative">
          <img
            className="relative w-10 h-10 sm:w-[53px] sm:h-[54px] flex-shrink-0"
            alt="Group"
            src="/our-mission-vector.svg"
          />

          <div className="flex items-start gap-4 sm:gap-[29px] relative">
            <div className="flex items-start gap-4 sm:gap-[22px] relative flex-1">
              <div className="flex items-start gap-4 sm:gap-[22px] relative flex-1">
                <h2 className="[font-family:'Roboto',Helvetica] font-medium text-black text-xl sm:text-2xl tracking-[0] leading-tight sm:leading-9">
                  Our Mission
                </h2>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start gap-4 sm:gap-[17px] relative self-stretch w-full">
          <p className="relative self-stretch [font-family:'Roboto',Helvetica] font-normal text-black text-lg sm:text-xl tracking-[0] leading-relaxed sm:leading-[30px] text-left">
            To empower businesses with innovative digital solutions that transform operations, build trust, drive lasting growth and build connections.
          </p>
        </div>
      </div>

      <div className="flex flex-col items-start gap-2 relative self-stretch w-full">
        <div className="flex flex-col items-start justify-start gap-2 relative self-stretch w-full">
          {missionItems.map((item, index) => (
            <div
              key={index}
              className="inline-flex items-start justify-start gap-2 sm:gap-1.5 relative"
            >
              <img 
                src="/carbon_checkmark-filled.svg" 
                alt="checkmark" 
                className="w-4 h-4 flex-shrink-0"
              />
              <div className="relative [font-family:'Roboto',Helvetica] font-normal text-black text-sm sm:text-base tracking-[0] leading-relaxed sm:leading-6">
                {item}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
