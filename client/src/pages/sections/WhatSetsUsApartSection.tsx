export const WhatSetsUsApartSection = (): JSX.Element => {
  const cardsData = [
    {
      icon: "/industry-focus.svg",
      title: "Industry Focus",
      description: "We specialize exclusively in convenience stores, gas stations, and home healthcare, ensuring deep expertise in your specific needs."
    },
    {
      icon: "/rapid-implementation.svg",
      title: "Rapid Implementation",
      description: "Our proven methodologies get your solutions up and running quickly, with most implementations completed within 4-8 months."
    },
    {
      icon: "/partnership-approach.svg",
      title: "Partnership Approach",
      description: "We don't just deliver software - we become your technology partner, providing ongoing support and growth strategies."
    },
    {
      icon: "/proven-results.svg",
      title: "Proven Results",
      description: "Our clients see average revenue growth of 200%+ and operational efficiency improvements of 150%+ within the first year."
    }
  ];

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 lg:mb-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {cardsData.map((card, index) => (
          <div 
            key={index}
            className="flex flex-col items-start p-4 sm:p-5 lg:p-6 bg-[#F7F7F7] rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200"
          >
            {/* SVG Icon */}
            <div className="flex-shrink-0 mb-3 sm:mb-4">
              <img
                src={card.icon}
                alt={card.title}
                className="w-10 h-10 sm:w-12 sm:h-12 lg:w-[53px] lg:h-[54px]"
              />
            </div>

            {/* Text Content */}
            <div className="flex flex-col items-start w-full gap-2 sm:gap-3">
              {/* Title */}
              <div className="font-medium w-full text-lg sm:text-xl lg:text-2xl text-black leading-tight whitespace-nowrap">
                {card.title}
              </div>

              {/* Description */}
              <div className="font-normal w-full text-sm sm:text-base text-black leading-relaxed">
                {card.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
