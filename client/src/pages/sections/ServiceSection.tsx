import { CheckIcon } from "lucide-react";
import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const serviceData = [
  {
    title: "Custom POS & Inventory Systems",
    description:
      "Real-time tracking, sales analytics, expiry alerts, and automated reordering for convenience stores and gas stations.",
    features: [
      "Integrated fuel & retail POS",
      "Mobile fuel payment systems",
      "Multi-location management",
      "Travel route marketing",
    ],
  },
  {
    title: "Custom POS & Inventory Systems",
    description:
      "Real-time tracking, sales analytics, expiry alerts, and automated reordering for convenience stores and gas stations.",
    features: [
      "Integrated fuel & retail POS",
      "Mobile fuel payment systems",
      "Multi-location management",
      "Travel route marketing",
    ],
  },
];

export const ServiceSection = (): JSX.Element => {
  return (
    <section className="w-full relative">
      <div className="flex items-start gap-8">
        {serviceData.map((service, index) => (
          <Card
            key={index}
            className="w-[378px] h-[450px] bg-[#efefef80] rounded border-none"
          >
            <CardContent className="flex items-center gap-2.5 px-3.5 py-[37px] h-full">
              <div className="flex flex-col w-[349px] items-end gap-4">
                <div className="flex flex-col items-end gap-[25px] w-full">
                  <div className="flex flex-col items-start gap-3 w-full">
                    <h3 className="w-full [font-family:'Roboto',Helvetica] font-medium text-black text-xl tracking-[0] leading-[30px]">
                      {service.title}
                    </h3>
                    <div className="flex flex-col items-start gap-6 w-full">
                      <p className="w-[348px] [font-family:'Roboto',Helvetica] font-normal text-black text-base tracking-[0] leading-6">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-[18px] w-full">
                    <h4 className="w-full [font-family:'Roboto',Helvetica] font-medium text-black text-xl tracking-[0] leading-[30px]">
                      Key Features
                    </h4>
                    <div className="flex flex-col items-start gap-2 w-full">
                      <div className="flex flex-col items-start justify-center gap-2 w-full">
                        {service.features
                          .slice(0, 2)
                          .map((feature, featureIndex) => (
                            <div
                              key={featureIndex}
                              className="inline-flex items-end justify-center gap-1.5"
                            >
                              <CheckIcon className="w-4 h-4 text-black" />
                              <div className="w-[265px] h-[18px] [font-family:'Roboto',Helvetica] font-normal text-black text-base tracking-[0] leading-6 whitespace-nowrap">
                                {feature}
                              </div>
                            </div>
                          ))}
                      </div>
                      <div className="flex flex-col items-start justify-center gap-2 w-full">
                        {service.features
                          .slice(2, 4)
                          .map((feature, featureIndex) => (
                            <div
                              key={featureIndex + 2}
                              className="inline-flex items-end justify-center gap-1.5"
                            >
                              <CheckIcon className="w-4 h-4 text-black" />
                              <div className="w-[265px] h-[18px] [font-family:'Roboto',Helvetica] font-normal text-black text-base tracking-[0] leading-6 whitespace-nowrap">
                                {feature}
                              </div>
                            </div>
                          ))}
                      </div>
                      <div className="flex items-center gap-[26px] w-full">
                        <div className="w-[287px] h-[18px]" />
                      </div>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-[349px] h-auto items-center justify-center gap-2.5 px-3 py-2 bg-white rounded border-[0.5px] border-solid border-[#7d7d7d] hover:bg-gray-50"
                  >
                    <span className="[font-family:'Roboto',Helvetica] font-normal text-[#00000033] text-lg text-center tracking-[0] leading-[25.0px] whitespace-nowrap">
                      Learn More
                    </span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
