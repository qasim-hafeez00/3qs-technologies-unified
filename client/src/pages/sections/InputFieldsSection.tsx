import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const InputFieldsSection = (): JSX.Element => {
  return (
    <div className="flex flex-col items-start gap-2 w-full">
      <div className="flex h-[15px] items-start gap-1 w-full">
        <Label className="[font-family:'Inter',Helvetica] font-normal text-dark-gray text-xs tracking-[0] leading-[normal]">
          Preferred Timeline
        </Label>
      </div>

      <Input
        className="flex items-start gap-3 px-4 py-3 w-full bg-white rounded border border-solid border-[#c5c5c5] [font-family:'Inter',Helvetica] font-normal text-secondary-gray text-base tracking-[0] leading-6"
        placeholder="When would you like to start"
      />
    </div>
  );
};
