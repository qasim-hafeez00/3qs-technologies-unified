import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export const IndustrySolutionsSection = (): JSX.Element => {
  const keySolutions = [
    {
      icon: "/custom-pos-vector.svg",
      title: "Fuel Payment Apps",
      description: "Real-time tracking, sales analytics, expiry alerts",
    },
    {
      icon: "/loyalty-app-vector.svg",
      title: "Multipoint POS",
      description: "Rewards programs, curbside pickup, mobile payments",
    },
    {
      icon: "/location-icon-vector.svg",
      title: "Regional Marketing",
      description: "Appear in 'near me' searches, Google Maps optimization",
    },
  ];

  const benefits = [
    "Real-time inventory tracking",
    "Customer loyalty programs",
    "Sales forecasting & analytics",
    "Mobile payment integration",
    "Hyperlocal marketing campaigns",
  ];

  return (
    <section id="gas-stations-convenience" className="w-full relative flex justify-center py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-12 lg:gap-16 w-full max-w-7xl mx-auto pb-8 sm:pb-12 lg:pb-[60px]">
        <img
          className="w-full max-w-[400px] sm:max-w-[500px] lg:w-[581px] h-48 sm:h-64 md:h-80 lg:h-[424px] rounded-lg object-cover flex-shrink-0 order-first lg:order-first"
          alt="Gas station and convenience store"
          src="/figmaAssets/placeholder-image-2.png"
        />

        <div className="flex flex-col w-full lg:w-[560px] items-start gap-8 sm:gap-12 lg:gap-[60px] flex-shrink-0 order-last lg:order-last">
          <div className="flex flex-col items-start gap-6 w-full">
            <div className="flex flex-col items-start gap-3 w-full">
              <div className="flex flex-col items-start gap-2 w-full">
                <h2 className="font-roboto font-medium text-black text-2xl sm:text-3xl lg:text-[28px] leading-tight lg:leading-[42px]">
                  Gas Stations + Convenience
                </h2>

                <p className="font-roboto font-normal text-black text-sm sm:text-base leading-relaxed lg:leading-6">
                  Streamline operations across fuel and retail with integrated
                  mobile payments, fuel station apps, pump management, and
                  regional marketing campaigns that increase customer retention.
                </p>
              </div>

              <div className="flex flex-col w-full lg:w-[468px] items-start gap-4 sm:gap-[18px]">
                <h3 className="font-roboto font-medium text-black text-xl sm:text-2xl leading-tight lg:leading-9">
                  Key Solutions
                </h3>

                <div className="flex flex-col items-start gap-6 sm:gap-[29px] w-full">
                  {keySolutions.map((solution, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 sm:gap-[29px] w-full"
                    >
                      <img
                        className="w-10 h-10 sm:w-[53px] sm:h-[54px] flex-shrink-0"
                        alt="Solution icon"
                        src={solution.icon}
                      />

                      <div className="flex items-start sm:items-center gap-4 sm:gap-[22px] flex-1">
                        <div className="flex flex-col w-full lg:w-[336px] items-start">
                          <h4 className="font-roboto font-semibold text-[#212020] text-base sm:text-lg leading-tight lg:leading-[27px]">
                            {solution.title}
                          </h4>

                          <p className="font-roboto font-normal text-black text-sm leading-relaxed lg:leading-[21px]">
                            {solution.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col items-start gap-4 sm:gap-[18px] w-full">
              <h3 className="font-roboto font-medium text-black text-xl sm:text-2xl leading-tight lg:leading-9">
                What You Get
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 w-full">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3 w-full">
                    <div className="inline-flex items-start mt-1 flex-shrink-0">
                      <img
                        src="/carbon_checkmark-filled.svg"
                        alt="Checkmark"
                        className="w-4 h-4"
                      />
                    </div>
                    <span className="font-roboto font-normal text-black text-sm sm:text-base leading-relaxed">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Link href="/contact">
            <Button
              className="h-auto px-4 sm:px-6 py-2 sm:py-3 rounded border w-full sm:w-auto text-sm sm:text-base"
              style={{
                background: '#0848c8',
                borderColor: '#0848c8',
                color: '#ffffff'
              }}
            >
              Book free consultation
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
