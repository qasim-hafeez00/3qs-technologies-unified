import { useEffect, useRef, useState } from "react";

export const VideoSection = (): JSX.Element => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);

    // Try to keep state in sync with autoplay/muted behavior
    setIsPlaying(!v.paused);

    return () => {
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
    };
  }, []);

  const togglePlay = async () => {
    const v = videoRef.current;
    if (!v) return;

    try {
      if (v.paused) {
        await v.play();
        setIsPlaying(true);
      } else {
        v.pause();
        setIsPlaying(false);
      }
    } catch (e) {
      // If play fails due to browser policy, just set state conservatively
      setIsPlaying(!v.paused);
    }
  };
  return (
    <section className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] xl:h-[804px] overflow-hidden bg-black/80">
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/6995355_Vr_Vr_Headset_3840x2160.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

  {/* Optional: Dark overlay for better text readability - placed between the video and content */}
      <div className="absolute inset-0 bg-black/75 z-5"></div>

      {/* Play / Pause Controls - centered in middle of hero with text/content below */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none">
        <button
          type="button"
          aria-label={isPlaying ? "Pause background video" : "Play background video"}
          onClick={togglePlay}
          className="pointer-events-auto bg-white/10 hover:bg-white/20 text-white rounded-full p-3 md:p-4 lg:p-5 flex items-center justify-center transition mb-4 sm:mb-6"
        >
          {isPlaying ? (
            // Pause icon
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 md:w-6 md:h-6">
              <rect x="6" y="4" width="4" height="16" />
              <rect x="14" y="4" width="4" height="16" />
            </svg>
          ) : (
            // Play icon
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6">
              <path d="M5 3v18l15-9L5 3z" />
            </svg>
          )}
        </button>

        {/* Spacer: push content slightly lower so main heading and copy appear below the button */}
        <div className="mt-6 w-full flex items-center justify-center">
          {/* keep existing content in place by leaving this area for the heading/description */}
        </div>
      </div>

  {/* Content Overlay - Positioned at bottom to match mock */}
  <div className="relative z-10 flex items-end justify-center h-full w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pb-8 sm:pb-10 md:pb-12 lg:pb-16 xl:pb-20">
        <div className="flex flex-col lg:flex-row items-start lg:items-end gap-4 sm:gap-6 lg:gap-20 w-full max-w-7xl">
          {/* Left Side - Main Heading */}
          <div className="flex flex-col w-full lg:w-[559px] text-center lg:text-left lg:mt-0 mt-2 lg:self-start">
            <h2 className="font-roboto font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-[40px] leading-tight lg:leading-[120%] text-[#EFE9E9] mb-3 sm:mb-4 lg:mb-6">
              Transforming Industries with AI Solutions
            </h2>
          </div>

          {/* Right Side - Description and Stats */}
          <div className="flex flex-col items-center lg:items-start gap-4 sm:gap-6 lg:gap-8 flex-1 text-center lg:text-left">
            {/* Description Text */}
            <p className="font-roboto font-normal text-sm sm:text-base leading-relaxed lg:leading-[150%] text-[#EFE9E9] max-w-full lg:max-w-none">
              At 3QS Technologies, we empower businesses through innovative AI software and digital marketing strategies. Our tailored solutions drive growth and enhance customer engagement across various sectors.
            </p>

            {/* Statistics */}
            <div className="flex flex-col sm:flex-row items-center lg:items-start gap-4 sm:gap-6 lg:gap-8 w-full">
              {/* Left Statistic */}
              <div className="flex flex-col items-center lg:items-start gap-1 sm:gap-2 flex-1">
                <div className="font-roboto font-black text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-[32px] leading-tight lg:leading-[150%] text-white">
                  75%
                </div>
                <p className="font-roboto font-normal text-xs sm:text-sm lg:text-base leading-relaxed lg:leading-[150%] text-white max-w-[180px] sm:max-w-[200px] lg:max-w-none text-center lg:text-left">
                  Client satisfaction rate exceeding industry standards.
                </p>
              </div>

              {/* Right Statistic */}
              <div className="flex flex-col items-center lg:items-start gap-1 sm:gap-2 flex-1">
                <div className="font-roboto font-black text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-[32px] leading-tight lg:leading-[150%] text-white">
                  100%
                </div>
                <p className="font-roboto font-normal text-xs sm:text-sm lg:text-base leading-relaxed lg:leading-[150%] text-white max-w-[180px] sm:max-w-[200px] lg:max-w-none text-center lg:text-left">
                  Successful project delivery on time and within budget.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      
    </section>
  );
};
