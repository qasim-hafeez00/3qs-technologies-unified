export const ContactHeroSection = (): JSX.Element => {
  return (
    <section className="w-full flex justify-center py-6 sm:py-8 md:py-12 px-4">
      <div className="w-full max-w-[980px] flex flex-col items-center gap-8">
        {/* Container with image + content stacked for narrow, side-by-side for wide */}
        <div className="w-full flex flex-col items-center gap-8">
          {/* Text content */}
          <div className="w-full flex flex-col items-center text-center">
            <div className="w-full max-w-[613px] flex flex-col items-center gap-[34px]">
              <h2 className="font-roboto font-medium text-[40px] leading-[48px] text-black text-center">
                Ready to <span className="text-[#0848C8]">Transform</span>
                <br />
                Your Business?
              </h2>

              <p className="text-black font-roboto text-[20px] leading-[30px] text-center font-normal">
                Schedule a free consultation to discover how we can help your
                business grow with custom technology solutions and digital
                marketing strategies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
