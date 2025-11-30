import React from "react";
import { Link } from "wouter";
import { scrollToTop } from "@/hooks/use-scroll-to-top";

export const UnifiedFooter = (): JSX.Element => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="flex w-full max-w-[1440px] mx-auto bg-white px-4 md:px-16 py-12 flex-col items-center gap-12">
      {/* Main Footer Content */}
      <div className="flex w-full max-w-[1280px] flex-col items-start gap-12 self-stretch">
        {/* Top Row - Company Title, Navigation, Social Media */}
        <div className="flex flex-col lg:flex-row items-center w-full gap-8 lg:gap-0">
          {/* Company Title */}
          <div className="font-roboto font-semibold text-black text-3xl">
            3Qs Technologies
          </div>

          {/* Navigation Links - Centered */}
          <div className="flex flex-col md:flex-row items-center gap-8 mx-auto lg:mr-16">
            <Link href="/services" onClick={scrollToTop}>
              <span className="font-roboto font-semibold text-black text-base cursor-pointer hover:text-[#0848c8] transition-colors">
                Services
              </span>
            </Link>
            <Link href="/industries" onClick={scrollToTop}>
              <span className="font-roboto font-semibold text-black text-base cursor-pointer hover:text-[#0848c8] transition-colors">
                Industry
              </span>
            </Link>
            <Link href="/about" onClick={scrollToTop}>
              <span className="font-roboto font-semibold text-black text-base cursor-pointer hover:text-[#0848c8] transition-colors">
                About Us
              </span>
            </Link>
            <Link href="/contact" onClick={scrollToTop}>
              <span className="font-roboto font-semibold text-black text-base cursor-pointer hover:text-[#0848c8] transition-colors">
                Contact Us
              </span>
            </Link>
          </div>

          {/* LinkedIn Icon */}
          <div className="flex items-center lg:ml-auto">
            <div className="w-6 h-6">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" fill="#0848C8"/>
              </svg>
            </div>
          </div>
        </div>


         {/* Divider Line */}
         <div className="w-full h-px bg-gray-300"></div>

         {/* Bottom Section - Copyright and Policy Links */}
         <div className="flex flex-col-reverse md:flex-row justify-center items-center w-full gap-8">
           {/* Copyright */}
           <div className="font-roboto font-normal text-base text-black text-center md:text-left">
             © {currentYear} 3qs technology. All rights reserved.
           </div>

           {/* Policy Links */}
           <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
             <a href="#" className="font-roboto font-normal text-base text-black hover:text-[#0848c8] transition-colors cursor-pointer underline">
               Privacy Policy
             </a>
             <a href="#" className="font-roboto font-normal text-base text-black hover:text-[#0848c8] transition-colors cursor-pointer underline">
               Terms of Use
             </a>
             <a href="#" className="font-roboto font-normal text-base text-black hover:text-[#0848c8] transition-colors cursor-pointer underline">
               Cookie Policy
             </a>
           </div>
         </div>
      </div>
    </footer>
  );
};
