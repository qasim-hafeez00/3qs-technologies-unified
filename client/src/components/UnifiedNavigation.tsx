import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X } from "lucide-react";
import { scrollToTop } from "@/hooks/use-scroll-to-top";

export const UnifiedNavigation = (): JSX.Element => {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { label: "Home", href: "/" },
    { label: "Industries", href: "/industries" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Blogs", href: "/blog" },
  ];

  const isActive = (href: string) => {
    if (href === "/" && location === "/") return true;
    if (href !== "/" && location.startsWith(href)) return true;
    return false;
  };

  return (
    <nav className="flex w-full h-16 md:h-[72px] items-center justify-center px-4 md:px-8 lg:px-16 py-0 bg-white border-b sticky top-0 z-50">
      <div className="flex items-center justify-between gap-4 md:gap-8 w-full max-w-screen-xl">
        {/* Logo */}
        <div className="flex items-center flex-1">
          <Link href="/" onClick={scrollToTop}>
            <div className="font-roboto font-bold text-black text-base md:text-lg tracking-[0] leading-[27px] whitespace-nowrap cursor-pointer hover:text-[#0848c8] transition-colors">
              3Qs technologies
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center">
          <div className="flex items-center gap-6 lg:gap-8">
            {navigationItems.map((item, index) => (
              <Link key={index} href={item.href} onClick={scrollToTop}>
                <div
                  className={`font-roboto font-normal text-sm lg:text-base transition-all duration-200 ease-out cursor-pointer relative group ${
                    isActive(item.href)
                      ? "text-[#0848c8] font-semibold"
                      : "text-black hover:text-[#0848c8]"
                  }`}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#0848c8] rounded-full animate-fade-in" />
                  )}
                  <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#0848c8] rounded-full transition-all duration-200 ease-out group-hover:w-full" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Desktop CTA Button */}
        <div className="hidden lg:flex items-center justify-end flex-1">
          <Link href="/contact" onClick={scrollToTop}>
            <Button
              variant="outline"
              className="h-auto px-4 lg:px-6 py-2 lg:py-3 rounded border border-solid border-[#c0c1c3] bg-[linear-gradient(0deg,rgba(231,231,231,1)_0%,rgba(231,231,231,1)_100%)] font-roboto font-normal text-[#0848c8] text-sm lg:text-base hover:bg-[linear-gradient(0deg,rgba(221,221,221,1)_0%,rgba(221,221,221,1)_100%)] transition-all duration-200 ease-out hover:border-[#0848c8]/50 hover:shadow-md"
            >
              Book free consultation
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="p-2">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[350px]">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between mb-8">
                  <div className="font-roboto font-bold text-black text-lg">
                    3Qs technologies
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2"
                  >
                    <X className="h-6 w-6" />
                  </Button>
                </div>
                
                {/* Mobile Navigation Items */}
                <div className="flex flex-col gap-6 mb-8">
                  {navigationItems.map((item, index) => (
                    <Link 
                      key={index} 
                      href={item.href}
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        scrollToTop();
                      }}
                    >
                      <div
                        className={`font-roboto font-normal text-lg transition-all duration-200 ease-out cursor-pointer relative group ${
                          isActive(item.href)
                            ? "text-[#0848c8] font-semibold"
                            : "text-black hover:text-[#0848c8]"
                        }`}
                      >
                        {item.label}
                        {isActive(item.href) && (
                          <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#0848c8] rounded-full animate-fade-in" />
                        )}
                        <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#0848c8] rounded-full transition-all duration-200 ease-out group-hover:w-full" />
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Mobile CTA Button */}
                <div className="mt-auto">
                  <Link href="/contact" onClick={() => {
                    setIsMobileMenuOpen(false);
                    scrollToTop();
                  }}>
                    <Button
                      variant="outline"
                      className="w-full h-auto px-6 py-3 rounded border border-solid border-[#c0c1c3] bg-[linear-gradient(0deg,rgba(231,231,231,1)_0%,rgba(231,231,231,1)_100%)] font-roboto font-normal text-[#0848c8] text-base hover:bg-[linear-gradient(0deg,rgba(221,221,221,1)_0%,rgba(221,221,221,1)_100%)] transition-all duration-200 ease-out hover:border-[#0848c8]/50 hover:shadow-md"
                    >
                      Book free consultation
                    </Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};
