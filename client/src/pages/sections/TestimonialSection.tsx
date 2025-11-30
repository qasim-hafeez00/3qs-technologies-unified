import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    rating: 5,
    quote:
      "3Qs technology has transformed our business process. It's efficient, user-friendly, and has saved us countless hours and energy!",
    client: {
      name: "Emily Johnson",
      title: "Home healthcare business owner",
      avatar: "/figmaAssets/avatar-image.png",
      company: {
        name: "Home healthcare",
        logo: "/84538bf47072e35214ff88a567ad58cfee13c7f3.png",
      },
    },
  },
  {
    rating: 5,
    quote:
      "The team at 3Q understood our needs and delivered a solution that integrated seamlessly with our workflows.",
    client: {
      name: "Michael Thompson",
      title: "Clinic Operations Manager",
      avatar: "https://writersatthewoolshed.com.au/__static/091c86db649ae6b3dc8d5f6e3cbce704/michaelthompson-copy.jpg",
      company: {
        name: "Community Clinic",
        logo: "/figmaAssets/3d6a3629ec972f167d441ed2091ad14b9e86944e.png",
      },
    },
  },
  {
    rating: 5,
    quote:
      "Implementation was fast and the system is intuitive. Our staff adoption was quick and our admin time dropped significantly.",
    client: {
      name: "Sara Lee",
      title: "Practice Administrator",
        avatar: "https://thvnext.bing.com/th/id/OIP.FEdfDgyRHghloH5WPZsYDwHaHa?w=194&h=194&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3",
      company: {
        name: "Care Partners",
        logo: "/figmaAssets/8be106d5932d5c841f3792877c64c13bf6943fa3.jpg",
      },
    },
  },
];

export const TestimonialSection = (): JSX.Element => {
  const [index, setIndex] = React.useState(0);

  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);

  const active = testimonials[index];

  return (
    <section className="flex flex-col items-center gap-12 sm:gap-16 lg:gap-20 bg-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-8 sm:py-12 md:py-16 lg:py-20">
      <h2 className="font-roboto font-medium text-black text-2xl sm:text-3xl md:text-4xl lg:text-[40px] text-center leading-tight lg:leading-[48px] max-w-4xl">
        What our existing clients have to say about us
      </h2>

      <div className="flex flex-col items-center gap-12 sm:gap-16 lg:gap-20 w-full max-w-4xl lg:max-w-[1192px]">
        <div className="flex items-center gap-8 sm:gap-12 relative w-full">
          {/* Left Arrow */}
          <Button
            variant="outline"
            size="sm"
            className="rounded-full w-10 h-10 p-0 border-gray-300 flex-shrink-0"
            onClick={prev}
          >
            <ChevronLeftIcon className="h-4 w-4" />
          </Button>

          {/* Main Content */}
          <div className="flex flex-col items-center gap-8 sm:gap-12 relative flex-1">
            <Card className="max-w-screen-md w-full border-0 shadow-none bg-transparent">
              <CardContent className="flex flex-col items-center gap-6 sm:gap-8 p-0">
                <img
                  className="relative flex-[0_0_auto] w-16 h-16 sm:w-20 sm:h-20"
                  alt="Stars"
                  src="/figmaAssets/stars.svg"
                />

                <blockquote className="relative w-full font-roboto font-medium text-black text-lg sm:text-xl lg:text-2xl text-center leading-tight lg:leading-[33.6px] px-4">
                  "{active.quote}"
                </blockquote>

                {/* Profile and Company Layout */}
                <div className="flex items-center gap-4 sm:gap-6 px-2 py-0 relative w-full justify-center">
                  {/* Profile Image */}
                  <Avatar className="w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0">
                    <AvatarImage
                      src={active.client.avatar}
                      alt={active.client.name}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        const img = e.currentTarget as HTMLImageElement;
                        if (img.src.endsWith("/figmaAssets/avatar-image.png")) return;
                        img.src = "/figmaAssets/avatar-image.png";
                      }}
                    />
                    <AvatarFallback>
                      {active.client.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>

                  {/* Name and Title */}
                  <div className="flex flex-col items-start relative text-left">
                    <div className="text-black font-roboto font-semibold text-sm sm:text-base leading-relaxed">
                      {active.client.name}
                    </div>
                    <div className="text-gray-600 font-roboto font-normal text-sm leading-relaxed">
                      {active.client.title}
                    </div>
                  </div>

                  {/* Separator Line */}
                  <div className="w-px h-12 bg-gray-300 flex-shrink-0"></div>

                  {/* Company Logo */}
                  <div className="flex items-center gap-2">
                    <img
                      className="h-10 sm:h-12 w-auto object-contain"
                      alt={active.client.company.name}
                      src={active.client.company.logo}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Dots Indicator */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full ${
                    i === index ? "bg-black" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Arrow */}
          <Button
            variant="outline"
            size="sm"
            className="rounded-full w-10 h-10 p-0 border-gray-300 flex-shrink-0"
            onClick={next}
          >
            <ChevronRightIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};
