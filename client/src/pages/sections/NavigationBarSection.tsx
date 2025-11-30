import React from "react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

export const NavigationBarSection = (): JSX.Element => {
  const navigationItems = [
    { label: "Home", href: "#" },
    { label: "Industries", href: "#" },
    { label: "Services", href: "#" },
    { label: "About", href: "#" },
    { label: "Contact", href: "#" },
  ];

  return (
    <header className="flex w-full h-[72px] items-center justify-center px-16 py-0 bg-white">
      <div className="items-center justify-center gap-8 w-full flex">
        <div className="items-start flex-1 flex">
          <div className="[font-family:'Roboto',Helvetica] font-bold text-black text-lg tracking-[0] leading-[27px] whitespace-nowrap">
            3Qs technologies
          </div>
        </div>

        <NavigationMenu>
          <NavigationMenuList className="flex items-center gap-8">
            {navigationItems.map((item, index) => (
              <NavigationMenuItem key={index}>
                <NavigationMenuLink
                  href={item.href}
                  className="font-text-regular-normal font-[number:var(--text-regular-normal-font-weight)] text-black text-[length:var(--text-regular-normal-font-size)] tracking-[var(--text-regular-normal-letter-spacing)] leading-[var(--text-regular-normal-line-height)] whitespace-nowrap [font-style:var(--text-regular-normal-font-style)] hover:text-[#0848c8] transition-colors"
                >
                  {item.label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center justify-end flex-1">
          <Button
            variant="outline"
            className="h-auto px-6 py-3 rounded border border-solid border-[#c0c1c3] bg-[linear-gradient(0deg,rgba(231,231,231,1)_0%,rgba(231,231,231,1)_100%)] font-text-regular-normal font-[number:var(--text-regular-normal-font-weight)] text-[#0848c8] text-[length:var(--text-regular-normal-font-size)] tracking-[var(--text-regular-normal-letter-spacing)] leading-[var(--text-regular-normal-line-height)] [font-style:var(--text-regular-normal-font-style)] hover:bg-[linear-gradient(0deg,rgba(221,221,221,1)_0%,rgba(221,221,221,1)_100%)]"
          >
            Book free consultation
          </Button>
        </div>
      </div>
    </header>
  );
};
