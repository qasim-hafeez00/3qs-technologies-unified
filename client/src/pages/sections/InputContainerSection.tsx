import React from "react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const InputContainerSection = (): JSX.Element => {
  return (
    <div className="w-full flex flex-col items-start gap-2 relative">
      <div className="flex items-start gap-1 relative w-full">
        <Label className="[font-family:'Inter',Helvetica] font-normal text-dark-gray text-xs tracking-[0] leading-[normal]">
          Tell us about your current challenges
        </Label>
      </div>

      <Textarea
        className="min-h-[85px] px-4 py-3 bg-white border border-solid border-[#c5c5c5] rounded [font-family:'Inter',Helvetica] font-normal text-secondary-gray text-base tracking-[0] leading-6 resize-none"
        placeholder="What are the challenges you're currently facing"
        defaultValue=""
      />
    </div>
  );
};
