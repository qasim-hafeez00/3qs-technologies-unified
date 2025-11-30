import { Link } from "wouter";

export const StatsSection = (): JSX.Element => {
  return (
  <section className="w-full bg-white py-6 sm:py-8 md:py-12 lg:py-16 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      <div className="w-full flex justify-center">
        <div className="flex flex-col items-center gap-4 sm:gap-6 lg:gap-[10px] bg-[#EFEFEF] border border-gray-300 rounded-lg p-4 sm:p-6 lg:p-8 w-full max-w-4xl lg:max-w-6xl mx-auto">
          {/* Top Spacing Section */}
          <div className="flex flex-col items-center w-full py-3 sm:py-4 lg:py-6">
          </div>

          {/* Title and Paragraph Section */}
          <div className="flex flex-col items-center w-full max-w-4xl px-4">
            <h2 className="font-roboto font-medium text-black text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-[40px] tracking-[0] leading-tight lg:leading-[48px] text-center mb-3 sm:mb-4 lg:mb-6">
              Ready to Transform Your Business?
            </h2>

            <p className="font-roboto font-normal text-black text-sm sm:text-base lg:text-lg xl:text-xl tracking-[0] leading-relaxed lg:leading-[30px] text-center max-w-3xl">
              Schedule a free consultation to see how our industry-specific solutions can help your business grow and compete with larger enterprises.
            </p>
          </div>

          {/* Button Section */}
          <div className="flex flex-col items-center w-full py-3 sm:py-4 lg:py-6">
            <Link href="/contact">
              <button className="bg-white text-[#0848C8] border border-[#0848C8] px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 lg:py-4 rounded-lg font-medium hover:bg-[#0848C8] hover:text-white transition-colors text-sm sm:text-base w-full sm:w-auto">
                Schedule free consultation
              </button>
            </Link>
          </div>

          {/* Bottom Spacing Section */}
          <div className="flex flex-col items-center w-full py-3 sm:py-4 lg:py-6">
          </div>
        </div>
      </div>
    </section>
  );
};
