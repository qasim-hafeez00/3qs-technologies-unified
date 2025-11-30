import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export const FormWrapperSection = (): JSX.Element => {
  const contactItems = [
    {
      icon: "/figmaAssets/group-9-1.png",
      title: "Phone",
      subtitle: "(555) 123-4567",
      description: "Mon-Fri 8AM-6PM CST",
    },
    {
      icon: "/figmaAssets/group-9-2.png",
      title: "Email",
      subtitle: "hello@3qstech.com",
      description: "We respond within 2 hours",
    },
    {
      icon: "/figmaAssets/group-9-3.png",
      title: "Office",
      subtitle: "Columbus, Ohio",
      description: "Serving nationwide",
    },
  ];

  return (
    <Card className="w-full max-w-md bg-[#efefef] rounded-lg">
      <CardContent className="flex flex-col gap-8 p-8">
        {contactItems.map((item, index) => (
          <div key={index} className="flex items-center gap-6 w-full">
            <img
              className="w-[53px] h-[54px] flex-shrink-0"
              alt="Contact icon"
              src={item.icon}
            />
            <div className="flex flex-col flex-1">
              <div className="[font-family:'Roboto',Helvetica] font-normal text-xl leading-[30px]">
                <span className="font-medium text-black">
                  {item.title}
                  <br />
                  {item.subtitle}
                  <br />
                </span>
                <span className="text-[#4e4e4e] text-base leading-6">
                  {item.description}
                </span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
