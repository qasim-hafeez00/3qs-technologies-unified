import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export const HeroTitleSection = (): JSX.Element => {
  return (
    <section className="w-full flex justify-center py-8 sm:py-10 md:py-12 lg:py-16 px-4 sm:px-6 md:px-8">
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left - Large Heading */}
        <div className="px-2 lg:px-6 animate-fade-in-up">
          <h1 className="font-roboto text-[#080C44] text-[52px] font-bold leading-[120%]">
            Empowering Industries with AI and
            <br />
            Digital Solutions
          </h1>
        </div>

        {/* Right - Paragraph + Buttons */}
        <div className="px-2 lg:px-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <p className="font-roboto font-normal text-black text-base md:text-lg leading-relaxed mb-6">
            At 3QS Technologies, we specialize in cutting-edge AI software
            development and innovative digital marketing strategies tailored to your
            industry. Let us help you transform your business and enhance customer
            engagement.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <Link href="/contact" className="w-full sm:w-auto">
              <Button 
                className="w-full sm:w-auto bg-[#0b59e6] text-white font-semibold px-6 py-3 rounded shadow hover:bg-[#0b59e6]/90 hover:shadow-lg"
                size="lg"
              >
                Book free consultation
              </Button>
            </Link>

            <Link href="/about" className="w-full sm:w-auto">
              <Button 
                variant="outline"
                className="w-full sm:w-auto border border-[#0b59e6] text-[#0b59e6] font-medium px-6 py-3 rounded hover:bg-[#f6f9ff] hover:border-[#0b59e6]/50 hover:shadow-md"
                size="lg"
              >
                About Us
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
