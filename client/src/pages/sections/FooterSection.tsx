import { FacebookIcon, InstagramIcon, LinkedinIcon } from "lucide-react";
import React from "react";
import { Separator } from "@/components/ui/separator";

export const FooterSection = (): JSX.Element => {
  const navigationLinks = [
    { label: "Services", href: "#" },
    { label: "Industry", href: "#" },
    { label: "About Us", href: "#" },
    { label: "Contact Us", href: "#" },
  ];

  const legalLinks = [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Use", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ];

  return (
    <footer className="flex flex-col w-full items-center gap-20 px-16 py-20 relative bg-white">
      <div className="flex-col max-w-screen-xl items-start gap-20 flex relative w-full flex-[0_0_auto]">
        <div className="items-center gap-8 self-stretch w-full flex-[0_0_auto] flex relative">
          <div className="flex flex-col items-start gap-6 relative flex-1 grow">
            <div className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-semibold text-black text-3xl tracking-[0] leading-[45px] whitespace-nowrap">
              3Qs Technologies
            </div>
          </div>

          <div className="inline-flex items-start justify-center gap-8 relative flex-[0_0_auto]">
            {navigationLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="relative w-fit mt-[-1.00px] font-text-small-semi-bold font-[number:var(--text-small-semi-bold-font-weight)] text-black text-[length:var(--text-small-semi-bold-font-size)] tracking-[var(--text-small-semi-bold-letter-spacing)] leading-[var(--text-small-semi-bold-line-height)] whitespace-nowrap [font-style:var(--text-small-semi-bold-font-style)] hover:opacity-70 transition-opacity"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center justify-end gap-3 relative flex-1 grow">
            <FacebookIcon className="relative w-6 h-6 text-black hover:opacity-70 transition-opacity cursor-pointer" />
            <InstagramIcon className="relative w-6 h-6 text-black hover:opacity-70 transition-opacity cursor-pointer" />
            <LinkedinIcon className="relative w-6 h-6 text-black hover:opacity-70 transition-opacity cursor-pointer" />
          </div>
        </div>

        <div className="flex flex-col items-center gap-8 relative self-stretch w-full flex-[0_0_auto]">
          <Separator className="relative self-stretch w-full h-px mt-[-1.00px]" />

          <div className="inline-flex items-start gap-6 relative flex-[0_0_auto]">
            <div className="relative w-fit mt-[-1.00px] font-text-small-normal font-[number:var(--text-small-normal-font-weight)] text-black text-[length:var(--text-small-normal-font-size)] tracking-[var(--text-small-normal-letter-spacing)] leading-[var(--text-small-normal-line-height)] whitespace-nowrap [font-style:var(--text-small-normal-font-style)]">
              © 2025 3qs technology. All rights reserved.
            </div>

            {legalLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="relative w-fit mt-[-1.00px] font-text-small-link font-[number:var(--text-small-link-font-weight)] text-black text-[length:var(--text-small-link-font-size)] tracking-[var(--text-small-link-letter-spacing)] leading-[var(--text-small-link-line-height)] underline whitespace-nowrap [font-style:var(--text-small-link-font-style)] hover:opacity-70 transition-opacity"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
