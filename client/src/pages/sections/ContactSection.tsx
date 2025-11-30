import {
  ChevronRightIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "lucide-react";
import React from "react";

const contactMethods = [
  {
    icon: MailIcon,
    title: "Email",
    subtitle: "Support at 3Qs technology",
    contact: "support@3qstechnologies.com",
    isLink: true,
  },
  {
    icon: PhoneIcon,
    title: "Phone",
    subtitle: "Reach us anytime",
    contact: "+1 (614) 289-1713",
    isLink: true,
  },
  {
    icon: MapPinIcon,
    title: "Office",
    subtitle: "1728 Schrock Rd Columbus, OH 43229",
    contact: "Get Directions",
    isLink: false,
    hasArrow: true,
  },
];

export const ContactSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-12 sm:gap-16 lg:gap-20 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-8 sm:py-12 md:py-16 lg:py-[60px] relative bg-white">
      <div className="flex flex-col max-w-screen-xl w-full items-start relative">
        {/* Section Title */}
        <div className="items-start gap-2 flex flex-col max-w-[768px] relative w-full mb-8 sm:mb-12 lg:mb-16">
          <div className="flex-col items-start gap-1.5 self-stretch w-full flex relative">
            <h2 className="self-stretch font-roboto font-medium text-black text-2xl sm:text-3xl md:text-4xl lg:text-[40px] leading-tight lg:leading-[48px] text-left">
              Contact Us
            </h2>

            <p className="self-stretch font-roboto font-normal text-sm sm:text-base leading-relaxed lg:leading-6 text-black text-left">
              We&#39;re here to assist you with any inquiries.
            </p>
          </div>
        </div>

        {/* Content Row */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8 sm:gap-12 lg:gap-16 self-stretch w-full relative">
          {/* Contact Information */}
          <div className="flex flex-col max-w-full lg:max-w-[400px] items-start gap-8 relative order-2 lg:order-1">
            {contactMethods.map((method, index) => (
              <div
                key={index}
                className="flex-col items-start gap-3 self-stretch w-full flex relative"
              >
                {/* Icon and Title Row */}
                <div className="flex items-center gap-4 relative self-stretch w-full">
                  <method.icon className="relative w-6 h-6 text-[#0848c8] flex-shrink-0" />
                  <h3 className="w-fit font-roboto font-medium text-[#0848c8] text-[20px] leading-7 whitespace-nowrap relative">
                    {method.title}
                  </h3>
                </div>

                {/* Contact Details */}
                <div className="flex flex-col items-start gap-1 relative self-stretch w-full ml-10">
                  <div className="self-stretch font-roboto font-medium text-[16px] leading-6 relative text-black">
                    {method.subtitle}
                  </div>

                  {method.hasArrow ? (
                    <div className="inline-flex items-center justify-center gap-2 relative">
                      <a
                        href="https://share.google/iJEDVKKHUrS14sWC4"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative w-fit font-roboto font-normal text-[16px] text-black underline cursor-pointer"
                      >
                        {method.contact}
                      </a>
                      <ChevronRightIcon className="relative w-5 h-5 text-black" />
                    </div>
                  ) : method.isLink ? (
                    <a
                      href={method.title === "Email" ? `mailto:${method.contact}` : `tel:${method.contact}`}
                      className="relative self-stretch font-roboto font-normal text-[16px] text-black underline cursor-pointer"
                    >
                      {method.contact}
                    </a>
                  ) : (
                    <div className="relative self-stretch font-roboto font-normal text-[16px] text-black">
                      {method.contact}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Map Image */}
          <div className="relative w-full max-w-[400px] sm:max-w-[500px] lg:w-[582px] order-1 lg:order-2 flex-shrink-0 self-start mt-0 lg:-mt-20">
            <img
              className="relative w-full h-48 sm:h-64 md:h-80 lg:h-[471px] rounded-[8px] object-cover"
              alt="Office location map showing 3QS CPA and Refresh Dental on Schrock Rd"
              src="/figmaAssets/office-location-map.png"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
