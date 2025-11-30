// Vision card - content moved 4px higher without centering
export const ClientSuccessSection = (): JSX.Element => {
  const features = [
    "Help 10,000+ businesses by 2030",
    "Establish industry-leading standards for SMB tech solutions",
    "Create a nationwide network of successful digital businesses",
  ];

  return (
  <section className="flex flex-col w-full items-start justify-center gap-6 sm:gap-8 lg:gap-[30px] relative bg-[#F7F7F7] rounded-lg shadow-sm py-6 sm:py-8 px-6 sm:px-8 min-h-[340px] sm:min-h-[390px] lg:min-h-[440px]">
      <header className="flex flex-col items-start gap-4 sm:gap-5 w-full">
        <div className="flex items-start justify-start gap-5 sm:gap-[20px]">
          <img
            className="w-10 h-10 sm:w-[53px] sm:h-[54px] flex-shrink-0"
            alt="Group"
            src="/our-mission-vector.svg"
          />
          <div className="flex items-center">
            <h2 className="[font-family:'Roboto',Helvetica] font-medium text-black text-xl sm:text-2xl tracking-[0] leading-tight sm:leading-9">
              Our Vision
            </h2>
          </div>
        </div>

        <div className="w-full">
          <p className="[font-family:'Roboto',Helvetica] font-normal text-black text-lg sm:text-xl tracking-[0] leading-relaxed sm:leading-[30px]">
            We deliver tailored software and marketing strategies that make businesses visible, efficient, and future-ready all while keeping people at the center of technology.
          </p>
        </div>
      </header>

      <div className="flex flex-col items-start gap-2 w-full">
        <div className="flex flex-col items-start justify-center gap-2 w-full">
          {features.map((feature, index) => (
            <div key={index} className="inline-flex items-center gap-2 sm:gap-1.5">
              <img 
                src="/carbon_checkmark-filled.svg" 
                alt="checkmark" 
                className="w-4 h-4 flex-shrink-0"
              />
              <span className="[font-family:'Roboto',Helvetica] font-normal text-black text-sm sm:text-base tracking-[0] leading-relaxed sm:leading-6">
                {feature}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
