// React import not required with JSX transform
import { Card, CardContent } from "@/components/ui/card";
import CalendlyInline from '@/components/CalendlyInline';
import React, { useState } from 'react';
import { Separator } from "@/components/ui/separator";

export const ContactFormSection = (): JSX.Element => {
  const [selected, setSelected] = useState<string>('free-business-consultation');
  // restore last selection
  React.useEffect(() => {
    try {
      const saved = localStorage.getItem('calendly_selected');
      if (saved) setSelected(saved);
    } catch {}
  }, []);

  React.useEffect(() => {
    try {
      localStorage.setItem('calendly_selected', selected);
    } catch {}
  }, [selected]);
  const statsData = [
    {
      value: "4.9/5",
      label: "Client Rating",
    },
    {
      value: "340%",
      label: "Avg ROI",
    },
  ];

  return (
    <Card className="w-full max-w-[387px] bg-[#efefef] rounded-lg">
      <CardContent className="flex flex-col items-center gap-[22px] p-8">
        <div className="flex flex-col items-center gap-3 w-full">
          <img
            className="w-[53px] h-[54px]"
            alt="Group"
            src="/figmaAssets/group-9-4.png"
          />

          <div className="flex flex-col items-center gap-[11px] w-[273px]">
            <div className="flex flex-col items-center gap-[22px] w-full">
              <div className="h-[62px] flex flex-col items-start w-full">
                <div className="w-[273px] h-[62px] [font-family:'Roboto',Helvetica] font-normal text-transparent text-2xl text-center tracking-[0] leading-9">
                  <span className="font-semibold text-[#0848c8]">
                    500+
                    <br />
                  </span>

                  <span className="text-black text-xl leading-[30px]">
                    Successful Implementations
                  </span>
                </div>
              </div>
            </div>
          </div>

          <Separator className="w-full h-px" />
        </div>

        <div className="flex w-[281px] items-center justify-between">
          {statsData.map((stat, index) => (
            <div
              key={index}
              className="[font-family:'Roboto',Helvetica] font-normal text-black text-xl text-center tracking-[0] leading-5"
            >
              <span className="font-medium leading-[27.8px]">
                {stat.value}
                <br />
              </span>

              <span className="text-base leading-[22.2px]">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="w-full flex flex-col items-center justify-center mt-4">
          <div className="flex gap-2 mb-4">
            <button onClick={() => setSelected('free-business-consultation')} className="px-3 py-1 rounded bg-gray-100">Free Business Consultation</button>
            <button onClick={() => setSelected('pos-demo')} className="px-3 py-1 rounded bg-gray-100">POS System Demo</button>
            <button onClick={() => setSelected('software-review')} className="px-3 py-1 rounded bg-gray-100">Software Development Review</button>
            <button onClick={() => setSelected('marketing-audit')} className="px-3 py-1 rounded bg-gray-100">Digital Marketing Audit</button>
          </div>

          <div className="w-full">
            {selected === 'free-business-consultation' && (
              <CalendlyInline url="https://calendly.com/3qscpa/new-meeting" />
            )}
            {selected === 'pos-demo' && (
              <CalendlyInline url="https://calendly.com/3qscpa/pos-system-demo" />
            )}
            {selected === 'software-review' && (
              <CalendlyInline url="https://calendly.com/3qscpa/software-development-review" />
            )}
            {selected === 'marketing-audit' && (
              <CalendlyInline url="https://calendly.com/3qscpa/digital-marketing-audit" />
            )}
          </div>

          <div className="w-full mt-4">
            <div className="p-3 bg-white rounded shadow">
              <h4 className="font-medium mb-2">Book directly (optional)</h4>
              <form id="programmatic-booking-form" onSubmit={async (e) => {
                e.preventDefault();
                const form = e.currentTarget as HTMLFormElement;
                const fd = new FormData(form);
                const name = (fd.get('name') as string) || '';
                const email = (fd.get('email') as string) || '';
                const phone = (fd.get('phone') as string) || '';

                const eventMap: Record<string, string> = {
                  'free-business-consultation': 'https://calendly.com/3qscpa/new-meeting',
                  'pos-demo': 'https://calendly.com/3qscpa/pos-system-demo',
                  'software-review': 'https://calendly.com/3qscpa/software-development-review',
                  'marketing-audit': 'https://calendly.com/3qscpa/digital-marketing-audit'
                };

                const baseUrl = eventMap[selected];
                if (!baseUrl) {
                  alert('No Calendly link configured for this selection.');
                  return;
                }

                // Prefill Calendly fields and open scheduling page in a new tab.
                const params = new URLSearchParams();
                if (name) params.set('name', name);
                if (email) params.set('email', email);
                if (phone) params.set('a1', phone);

                const fullUrl = `${baseUrl}?${params.toString()}`;
                window.open(fullUrl, '_blank', 'noopener,noreferrer');
                form.reset();
              }}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  <input name="name" placeholder="Full name" className="border p-2 rounded" required />
                  <input name="email" type="email" placeholder="Email" className="border p-2 rounded" required />
                  <input name="phone" placeholder="Phone (optional)" className="border p-2 rounded" />
                </div>
                <div className="mt-2">
                  <button type="submit" className="px-3 py-1 bg-blue-600 text-white rounded">Create Booking</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
