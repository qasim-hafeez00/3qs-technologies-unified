// UI/UX Design cards
const cardData = [
  {
    title: "Launching a New Product",
    description:
      "Make your launch stand out with intuitive, user-focused design. We craft engaging UI/UX experiences that attract users and build a strong market presence from day one.",
    features: [
      "User-Centered UI/UX Design",
      "Visual Identity & Brand Alignment",
      "Launch-Ready Prototyping",
      "Market-Driven Design Strategy",
    ],
  },
  {
    title: "Redesigning Existing Applications",
    description:
      "Enhance your app's performance and appeal with a modern redesign. We update UI/UX to match current trends, improve usability, and deliver a refreshed user experience.",
    features: [
      "Modern UI/UX Redesign",
      "Improved Functionality & Efficiency",
      "Trend-Aligned Visual Updates",
      "Enhanced User Engagement",
    ],
  },
  {
    title: "Accessibility Audit",
    description:
      "Ensure your product is usable for everyone. We evaluate design accessibility and integrate user feedback to create inclusive, user-centered experiences that evolve with real needs.",
    features: [
      "Accessibility Evaluation & Compliance",
      "User Feedback Integration",
      "Inclusive Design Improvements",
      "Continuous UX Optimization",
    ],
  },
  {
    title: "Global Expansion",
    description:
      "Grow beyond borders with confidence. We help you reach new markets with localized strategies and culturally aware content that connects globally.",
    features: [
      "In-Depth Market Research & Entry Strategy",
      "Content Localization & Cultural Adaptation",
      "Multi-Region Campaign Management",
      "Scalable Growth Across Global Platforms",
    ],
  },
  {
    title: "Improving Customer Experience",
    description:
      "Enhance every interaction through data-driven insights. We craft personalized digital experiences that strengthen engagement and integrate seamlessly with emerging technologies.",
    features: [
      "Customer Journey Optimization",
      "Data-Driven Personalization",
      "Integration with Emerging Technologies",
      "Enhanced Engagement Across Touchpoints",
    ],
  },
  {
    title: "Growth and Scaling Limitations",
    description:
      "Overcome growth barriers with digital innovation. Our modernization solutions help you scale operations, explore new opportunities, and drive sustainable business growth.",
    features: [
      "Process Modernization & Automation",
      "Scalable System Architecture",
      "New Market Expansion Strategies",
      "Sustainable Growth Enablement",
    ],
  },
];

export const UIUXDesignSection = (): JSX.Element => {
  return (
    <section className="w-full py-4 sm:py-6 md:py-8 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      <div className="flex flex-col items-center gap-8 w-full max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col items-center gap-4">
          {/* Icon */}
          <div className="flex items-center justify-center flex-shrink-0 w-[55px] h-[55px] bg-[#EFEFEF] rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 38 38" fill="none">
              <path d="M32.6 15.8176C32.6 9.3032 32.6 6.0477 30.6076 4.023C28.6152 1.9983 25.4107 2 19 2H15.6C9.1893 2 5.9831 2 3.9924 4.023C2.0017 6.046 2 9.3032 2 15.8176C2 22.332 2 25.5875 3.9924 27.6122C4.7914 28.4231 5.7842 28.9093 7.1 29.2" stroke="#0848C8" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M36 28.35C36 25.1625 36 23.5696 35.1891 22.451C34.9269 22.0902 34.6097 21.773 34.2489 21.5109C33.1303 20.7 31.5375 20.7 28.35 20.7H19.85C16.6625 20.7 15.0696 20.7 13.951 21.5109C13.5902 21.773 13.273 22.0902 13.0109 22.451C12.2 23.5713 12.2 25.1642 12.2 28.35C12.2 31.5358 12.2 33.1304 13.0109 34.249C13.2735 34.6098 13.5913 34.9271 13.9527 35.1891C15.0696 36 16.6625 36 19.85 36H28.35C31.5375 36 33.1303 36 34.2489 35.1891C34.6097 34.9269 34.9269 34.6097 35.1891 34.249C36 33.1304 36 31.5375 36 28.35Z" stroke="#0848C8" strokeWidth="2.5" />
              <path d="M26.6501 25.8L28.2141 27.1481C28.872 27.7142 29.2001 27.9981 29.2001 28.35C29.2001 28.7019 28.872 28.9859 28.2141 29.552L26.6501 30.9M21.5501 25.8L19.9861 27.1481C19.3282 27.7142 19.0001 27.9981 19.0001 28.35C19.0001 28.7019 19.3282 28.9859 19.9861 29.552L21.5501 30.9M2.8501 8.80005H31.7501" stroke="#0848C8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Heading */}
          <h2
            className="text-center"
            style={{
              color: '#000',
              fontFamily: 'Roboto',
              fontSize: '24px',
              fontStyle: 'normal',
              fontWeight: 500,
              lineHeight: '150%'
            }}
          >
            UI/UX Design
          </h2>

          {/* Description */}
          <p
            className="text-center"
            style={{
              color: '#000',
              fontFamily: 'Roboto',
              fontSize: '14px',
              fontStyle: 'normal',
              fontWeight: 400,
              lineHeight: '150%'
            }}
          >
            Intuitive, user-focused designs tailored to your industry
          </p>
        </div>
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
