
// Software Development cards
const cardData = [
  {
    title: "Launching New Products or Services",
    description:
      "Accelerate your go-to-market strategy with custom mobile app development. We build scalable, high-performance apps that help you seize opportunities and stand out from the start.",
    features: [
      "Custom Mobile App Development",
      "Scalable & High-Performance Solutions",
      "Faster Go-to-Market Execution",
      "Strategy-Driven Product Launch Support",
    ],
  },
  {
    title: "Personalized Dashboards",
    description:
      "Get real-time insights with custom dashboards built for your business. Track performance, visualize data, and make informed decisions with ease.",
    features: [
      "Custom Dashboard Design",
      "Real-Time Data Visualization",
      "KPI Tracking & Reporting",
      "Seamless System Integration",
    ],
  },
  {
    title: "Continuous Improvement Post-Launch",
    description:
      "Keep your product evolving and competitive. We use user feedback and analytics to refine features, optimize performance, and ensure long-term growth.",
    features: [
      "Iterative Product Enhancements",
      "Data-Driven Optimization",
      "User Feedback Integration",
      "Long-Term Product Growth Strategy",
    ],
  },
];

export const SoftwareDevelopmentSection = (): JSX.Element => {
  return (
    <section className="w-full pt-2 sm:pt-3 md:pt-4 pb-4 sm:pb-6 md:pb-8 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      <div className="flex flex-col items-center gap-8 w-full max-w-7xl mx-auto">
        {/* Single row - 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-[33px] w-full">
          {cardData.map((card, index) => (
            <div
              key={index}
              className="flex flex-col items-center w-full max-w-sm lg:w-[378px] h-auto lg:h-[400px] p-4 sm:p-5 lg:p-[20px] rounded-2xl bg-[rgba(239,239,239,0.50)] border-2 border-transparent hover:border-[#0848C8] transition-colors duration-300"
            >
              <div className="flex flex-col w-full h-full items-start gap-3 sm:gap-[10px]">
                <h3 className="font-roboto font-medium text-lg sm:text-xl lg:text-[20px] leading-tight lg:leading-[150%] text-left w-full text-black">
                  {card.title}
                </h3>

                <p className="font-roboto font-normal text-sm sm:text-base lg:text-[16px] leading-relaxed lg:leading-[150%] text-left w-full text-black">
                  {card.description}
                </p>

                <div className="flex flex-col items-start gap-4 sm:gap-[18px] w-full">
                  <h4 className="font-roboto font-medium text-lg sm:text-xl lg:text-[20px] leading-tight lg:leading-[150%] text-left w-full text-black">
                    Key Features
                  </h4>

                  <div className="flex flex-col items-start gap-2 w-full">
                    {card.features.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="inline-flex items-start sm:items-center justify-start gap-2 sm:gap-1.5 w-full"
                      >
                        <img
                          src="/carbon_checkmark-filled.svg"
                          alt="checkmark"
                          className="w-4 h-4 flex-shrink-0"
                        />
                        <div className="font-roboto font-normal text-sm sm:text-base lg:text-[16px] leading-relaxed lg:leading-[150%] text-black">
                          {feature}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
