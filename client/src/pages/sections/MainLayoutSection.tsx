import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const industryData = [
  {
    image: "/figmaAssets/placeholder-image.png",
    title: "Convenience Stores",
    description:
      "Elevate your coffee experience with our top-notch brewing tools.",
    alt: "Placeholder image",
    sectionId: "convenience-stores",
  },
  {
    image: "/figmaAssets/placeholder-image-1.png",
    title: "Gas Stations + Convenience",
    description:
      "Enjoy the convenience of having your favorite coffee delivered right to your door.",
    alt: "Placeholder image",
    sectionId: "gas-stations-convenience",
  },
  {
    image: "/figmaAssets/placeholder-image-2.png",
    title: "Home Healthcare",
    description: "Manage patients, schedules, and compliance with secure, easy-to-use digital solutions.",
    alt: "Placeholder image",
    sectionId: "home-healthcare",
  },
];

export const MainLayoutSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-start gap-12 sm:gap-16 lg:gap-20 bg-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-8 sm:py-12 md:py-16 max-w-7xl mx-auto">
      <div className="flex flex-col items-start gap-12 sm:gap-16 lg:gap-20 w-full">
        <header className="flex flex-col lg:flex-row items-start gap-8 lg:gap-20 relative self-stretch w-full">
          <div className="flex flex-col items-start gap-4 relative flex-1 grow">
            <h2 className="self-stretch font-roboto font-medium text-2xl sm:text-3xl md:text-4xl lg:text-[40px] leading-tight lg:leading-[48px] text-center lg:text-left">
              <span className="text-black">
                Tailored Solutions for Your{" "}
              </span>
              <span className="text-[#0848c8]">Industry Needs</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 sm:gap-6 relative flex-1 grow">
            <p className="relative self-stretch font-roboto font-normal text-sm sm:text-base leading-relaxed text-black text-center lg:text-left">
              Our services are specifically designed for specific industries .
              Experience enhanced efficiency and customer engagement with our
              tailored offerings.
            </p>
          </div>
        </header>

        <main className="flex-col items-start gap-12 sm:gap-16 self-stretch w-full flex-[0_0_auto] flex relative">
          <div className="flex flex-col lg:flex-row items-start justify-center gap-8 sm:gap-12 relative self-stretch w-full">
            {industryData.map((industry, index) => (
              <Card
                key={index}
                className="flex flex-col items-center lg:items-start justify-end gap-6 sm:gap-8 relative flex-1 grow bg-transparent border-none shadow-none hover:shadow-none hover:translate-y-0"
              >
                <CardContent className="flex flex-col items-center lg:items-start gap-4 sm:gap-[18px] relative self-stretch w-full flex-[0_0_auto] p-0">
                  <img
                    className="relative w-full h-48 sm:h-64 md:h-[302px] rounded-lg object-cover"
                    alt={industry.alt}
                    src={industry.image}
                  />

                  <h3 className="relative self-stretch font-roboto font-medium text-black text-lg sm:text-xl lg:text-2xl tracking-[0] leading-tight lg:leading-[33.6px] text-center lg:text-left">
                    {industry.title}
                  </h3>

                  <p className="relative self-stretch font-roboto font-normal text-sm sm:text-base leading-relaxed text-black text-center lg:text-left">
                    {industry.description}
                  </p>
                </CardContent>

                <Link href={`/industries#${industry.sectionId}`} className="w-full lg:w-auto flex justify-center lg:justify-start">
                  <Button
                    variant="outline"
                    className="flex items-center justify-center gap-2 rounded w-full sm:w-auto px-3 sm:px-4 py-2 text-sm sm:text-base transition-all duration-300 ease-in-out hover:scale-110 hover:shadow-xl hover:border-[#0848c8] hover:text-[#0848c8] hover:bg-[#0848c8]/5 active:scale-95 active:shadow-md"
                    style={{
                      borderRadius: '4px',
                      border: '0.5px solid #7E7E7E',
                      background: '#FFF',
                      color: '#000',
                      fontFamily: 'Roboto',
                      fontWeight: 400,
                      lineHeight: '139%',
                      textAlign: 'center'
                    }}
                  >
                    Explore
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </main>
      </div>
    </section>
  );
};
