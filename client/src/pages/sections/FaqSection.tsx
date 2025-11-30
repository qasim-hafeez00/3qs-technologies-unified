import { Link } from "wouter";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export const FaqSection = (): JSX.Element => {
  const faqItems = [
    {
      id: "item-1",
      question: "What industries do you specialize in?",
      answer:
        "We focus on convenience stores, gas stations, and home healthcare, but our solutions are flexible enough to support other small to mid-sized businesses.",
      isOpen: true,
    },
    {
      id: "item-2",
      question: "Do you offer both software development and marketing?",
      answer: "Yes. We're a full-service partner, from building custom POS systems and mobile apps to running digital campaigns that grow your business.",
      isOpen: false,
    },
    {
      id: "item-3",
      question: "How do your solutions help my business grow?",
      answer: "Our tools streamline daily operations, improve customer engagement, and increase visibility across online platforms, turning efficiency into measurable growth.",
      isOpen: false,
    },
    {
      id: "item-4",
      question: "Are your healthcare solutions HIPAA-compliant?",
      answer: "Absolutely. We design healthcare systems with security and compliance in mind, ensuring patient data is safe and regulations are met.",
      isOpen: false,
    },
    {
      id: "item-5",
      question: "How long does it take to launch a project?",
      answer: "Timelines vary by project size, smaller digital campaigns can be launched in weeks, while custom software may take a few months. We'll provide a clear roadmap before we begin.",
      isOpen: false,
    },
    {
      id: "item-6",
      question: "Do you provide ongoing support?",
      answer: "Yes. We offer continuous support, updates, and optimization to keep your business running smoothly long after launch.",
      isOpen: false,
    },
  ];

  return (
    <section className="flex flex-col items-center gap-12 sm:gap-16 lg:gap-20 bg-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-8 sm:py-12 md:py-16 lg:py-20 max-w-7xl mx-auto">
      <div className="flex flex-col items-center gap-12 sm:gap-16 lg:gap-20 w-full">
        <header className="flex flex-col items-center gap-4 sm:gap-6 max-w-screen-md w-full px-4">
          <h2 className="font-roboto font-medium text-black text-2xl sm:text-3xl md:text-4xl lg:text-[40px] text-center leading-tight lg:leading-[48px]">
            FAQs
          </h2>

          <p className="font-roboto font-normal text-sm sm:text-base text-center leading-relaxed lg:leading-6 text-black max-w-2xl">
            Get answers to common questions about our services and solutions at
            3QS Technologies.
          </p>
        </header>

        <Accordion
          type="single"
          collapsible
          defaultValue="item-1"
          className="max-w-screen-md w-full px-4"
        >
          {faqItems.map((item) => (
            <AccordionItem
              key={item.id}
              value={item.id}
              className="border-b border-gray-200"
            >
              <AccordionTrigger className="flex items-center justify-between px-0 py-4 sm:py-5 text-left hover:no-underline [&[data-state=open]>svg]:rotate-180 text-sm sm:text-base">
                <span className="font-roboto font-medium text-left pr-4">
                  {item.question}
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-0 pb-4 sm:pb-5">
                <p className="font-roboto font-normal text-sm sm:text-base leading-relaxed text-gray-700">
                  {item.answer}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="flex flex-col items-center gap-8 sm:gap-10 mt-8 sm:mt-12">
          <h3 className="font-roboto font-semibold text-xl sm:text-2xl md:text-3xl text-center text-black">
            Still have questions?
          </h3>
          
          <p className="font-roboto font-normal text-sm sm:text-base lg:text-lg text-center text-gray-700 max-w-2xl">
            We're here to help you find the right solution.
          </p>
          
          <Link href="/contact">
            <Button 
              variant="outline"
              className="px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-medium transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg hover:border-[#0848c8] hover:text-[#0848c8] hover:bg-gray-50 active:scale-95 active:shadow-md"
              style={{
                background: '#FFF',
                border: '1px solid #7E7E7E',
                color: '#000',
                borderRadius: '6px'
              }}
            >
              Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
