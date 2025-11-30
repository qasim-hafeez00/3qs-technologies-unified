import { JSX, useMemo, useState, useEffect } from "react";
import { ContactHeroSection } from "./sections/ContactHeroSection";
import { UnifiedNavigation } from "@/components/UnifiedNavigation";
import { UnifiedFooter } from "@/components/UnifiedFooter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CalendlyEmbed } from "@/components/CalendlyEmbed";

export const Contact = (): JSX.Element => {
  const [open, setOpen] = useState(false);
  const [activeService, setActiveService] = useState<string | null>(null);

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const services = useMemo(
    () => [
      {
        key: "sdr",
        label: "Software Development",
        description: "Custom software solutions tailored to your business needs.",
        url: "https://calendly.com/3qscpa/software-development-review",
      },
      {
        key: "dma",
        label: "Digital Marketing",
        description: "Data-driven strategies to grow your online presence.",
        url: "https://calendly.com/3qscpa/digital-marketing-audit",
      },
      {
        key: "uiux",
        label: "UI/UX Design",
        description: "User-centric design to enhance customer experience.",
        url: "https://calendly.com/3qscpa/new-meeting",
      },
      {
        key: "new",
        label: "General Meeting",
        description: "General meeting to discuss your needs and timelines.",
        url: "https://calendly.com/3qscpa/new-meeting",
      },
    ],
    []
  );

  // derived state reserved for future enhancements (prefill, etc.)

  return (
    <div className="bg-[#ffffff] w-full min-h-screen flex flex-col">
      <UnifiedNavigation />

      <main className="flex-1 flex flex-col items-center">
        <ContactHeroSection />

        {/* Services Booking Section */}
        <section className="w-full py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map(service => (
              <Card key={service.key} className="h-full flex flex-col">
                <CardHeader>
                  <CardTitle className="text-base sm:text-lg">{service.label}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <Dialog open={open && activeService === service.key} onOpenChange={(o) => {
                    if (!o) {
                      setOpen(false);
                      setActiveService(null);
                    }
                  }}>
                    <DialogTrigger asChild>
                      <Button
                        className="w-full"
                        onClick={() => {
                          setActiveService(service.key);
                          setOpen(true);
                        }}
                        aria-label={`Schedule ${service.label}`}
                      >
                        Schedule
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl w-full h-[80vh] overflow-auto">
                      <DialogHeader>
                        <DialogTitle>{service.label}</DialogTitle>
                      </DialogHeader>
                      <CalendlyEmbed
                        url={service.url}
                        title={service.label}
                        description={service.description}
                        height={"75vh"}
                      />
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <UnifiedFooter />
    </div>
  );
};
