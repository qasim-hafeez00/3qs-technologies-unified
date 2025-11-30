
// Digital Marketing cards
const cardData = [
  {
    title: "Omni-channel Visibility Management",
    description:
      "One service that keeps your business visible, trusted, and consistent across all platforms.",
    features: [
      "Consistent Listings Across 10+ Platforms",
      "Manage Reviews and Build Reputation",
      "Run Hyperlocal, Location-Based Ads",
      "Track Visibility with Smart Analytics",
    ],
  },
  {
    title: "Staying Current with Trends",
    description:
      "Stay updated with industry trends using our agile Digital Marketing services.",
    features: [
      "Continuous Market & Competitor Monitoring",
      "Adaptive Strategies for Emerging Platforms",
      "Data-Driven Insights for Smarter Campaigns",
      "Trend Forecasting & Real-Time Optimization",
    ],
  },
  {
    title: "Campaign Launch",
    description:
      "Launch campaigns with precision and purpose. We plan and execute strategies that drive awareness, engagement, and conversions.",
    features: [
      "Strategic Campaign Planning",
      "Targeted Execution Across Channels",
      "Optimized for Leads & Sales",
      "Real-Time Performance Tracking",
    ],
  },
  {
    title: "Rebranding",
    description:
      "Refresh your brand with confidence. We handle logo redesigns, messaging updates, and identity shifts while maintaining consistency and trust.",
    features: [
      "Logo & Visual Identity Redesign",
      "Brand Messaging & Tone Development",
      "Updated Brand Guidelines",
      "Seamless Transition Across Platforms",
    ],
  },
  {
    title: "ICP & Market Segmentation",
    description:
      "We analyze trends and customer behavior to define your Ideal Customer Profile and segments, helping you target and engage the right audience effectively.",
    features: [
      "Ideal Customer Profile (ICP) Creation",
      "Data-Driven Market & Audience Segmentation",
      "Insights for Personalized Campaigns",
      "Improved Targeting & Conversion Rates",
    ],
  },
  {
    title: "Project Management",
    description:
      "Enhance customer satisfaction with AI-powered personalization, chatbots, and sentiment analysis to deliver tailored experiences and build loyalty.",
    features: [
      "AI-Driven Personalization",
      "Intelligent Chatbots",
      "Sentiment & Behavior Analysis",
      "Enhanced Customer Engagement",
    ],
  },
];

export const DigitalMarketingCardsSection = (): JSX.Element => {
  return (
    <section className="w-full pt-2 sm:pt-3 md:pt-4 pb-4 sm:pb-6 md:pb-8 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      <div className="flex flex-col items-center gap-8 w-full max-w-7xl mx-auto">
        {/* First row - 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-[33px] w-full">
          {cardData.slice(0, 3).map((card, index) => (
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

        {/* Second row - 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-[33px] w-full">
          {cardData.slice(3, 6).map((card, index) => (
            <div
              key={index + 3}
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
