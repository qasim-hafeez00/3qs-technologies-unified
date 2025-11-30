import { CheckIcon } from "lucide-react";
import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export const ConsultationWrapperSection = (): JSX.Element => {
  const benefits = [
    "Free 60-minute consultation call",
    "Custom strategy recommendations",
    "No obligation or sales pressure",
    "Industry-specific insights",
    "Implementation timeline",
  ];

  return (
    <Card className="w-full max-w-sm bg-[#efefef] rounded-lg">
      <CardContent className="flex flex-col items-center justify-center gap-2.5 px-[30px] py-[31px]">
        <div className="flex flex-col w-full items-start gap-[9px]">
          <h2 className="self-stretch [font-family:'Roboto',Helvetica] font-medium text-black text-2xl tracking-[0] leading-9 whitespace-nowrap">
            What You Get
          </h2>

          <div className="flex flex-col items-start gap-[30px] w-full">
            <div className="flex flex-col items-start gap-2 w-full">
              <div className="flex flex-col items-start justify-center gap-2 w-full">
                {benefits.slice(0, 2).map((benefit, index) => (
                  <div
                    key={index}
                    className="inline-flex items-end justify-center gap-1.5"
                  >
                    <CheckIcon className="w-4 h-4 text-green-600" />
                    <div className="w-[265px] [font-family:'Roboto',Helvetica] font-normal text-black text-base tracking-[0] leading-6 whitespace-nowrap">
                      {benefit}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col items-start justify-center gap-2 w-full">
                {benefits.slice(2).map((benefit, index) => (
                  <div
                    key={index + 2}
                    className="inline-flex items-end justify-center gap-1.5"
                  >
                    <CheckIcon className="w-4 h-4 text-green-600" />
                    <div className="w-[265px] [font-family:'Roboto',Helvetica] font-normal text-black text-base tracking-[0] leading-6 whitespace-nowrap">
                      {benefit}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-[26px] w-full">
                <div className="w-[287px] h-[18px]" />
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
