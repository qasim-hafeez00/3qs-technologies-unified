import { useLocation } from "wouter";

// Call to action section with navigation to contact page
export const CallToActionSection = (): JSX.Element => {
  const [, setLocation] = useLocation();

  const handleScheduleConsultation = () => {
    setLocation("/contact");
    window.scrollTo(0, 0);
  };
  return (
    <section
      className="w-full relative py-16 lg:py-20 h-auto lg:h-[363px]"
    >
      {/* Background Image with Figma styling */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            opacity: 0.4
          }}
        >
          <img
            alt=""
            className="absolute left-0 max-w-none w-full h-full object-cover"
            src="/figmaAssets/ready-to-transform-bg-hq.png"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: "rgba(7,3,63,0.1)"
          }}
        />
      </div>
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between w-full max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 gap-12 lg:gap-0">
        {/* Left Side - Call to Action */}
        <div className="flex flex-col items-center lg:items-start w-full lg:w-1/2 gap-6 text-center lg:text-left">
          <h2
            className="text-black font-roboto font-semibold leading-[150%] whitespace-normal lg:whitespace-nowrap text-2xl sm:text-3xl lg:text-[32px]"
          >
            Ready to Transform Your Business?
          </h2>

          <p
            className="text-black font-roboto font-medium leading-[150%] text-base max-w-[500px]"
          >
            Schedule a free consultation to see how our industry-specific solutions can help your business grow and compete with larger enterprises.
          </p>

          <button
            onClick={handleScheduleConsultation}
            className="bg-transparent text-[#0848C8] font-medium hover:bg-[#0848C8] hover:text-white hover:scale-105 hover:shadow-lg active:scale-95 active:shadow-sm transition-all duration-300 ease-in-out text-base inline-flex px-6 py-3 justify-center items-center gap-2 rounded border border-[#0848C8]"
          >
            Schedule free consultation
          </button>
        </div>

        {/* Right Side - Statistics */}
        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-end w-full lg:w-1/2 gap-8 sm:gap-16">
          <div className="flex flex-col gap-2 items-center lg:items-start text-center lg:text-left">
            <div
              className="text-black font-roboto font-black leading-[150%] text-3xl sm:text-[32px]"
            >
              98%
            </div>
            <div
              className="text-black font-roboto font-normal leading-[104%] text-base w-[148px]"
            >
              Client satisfaction rate
            </div>
          </div>

          <div className="flex flex-col gap-2 items-center lg:items-start text-center lg:text-left">
            <div
              className="text-black font-roboto font-black leading-[150%] text-3xl sm:text-[32px]"
            >
              100%
            </div>
            <div
              className="text-black font-roboto font-normal leading-[104%] text-base"
            >
              Successful project delivery<br />on time
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
