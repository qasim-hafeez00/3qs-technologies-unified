import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useContactForm } from '../../hooks/use-forms';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { useToast } from '../../hooks/use-toast';

const contactFormSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phoneNumber: z.string().optional(),
  companyName: z.string().optional(),
  businessType: z.string().optional(),
  primaryNeed: z.string().optional(),
  message: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

interface ContactFormProps {
  className?: string;
  title?: string;
  description?: string;
  showCompanyFields?: boolean;
  onSuccess?: () => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  className,
  title = "Get in Touch",
  description = "We'd love to hear from you. Send us a message and we'll respond as soon as possible.",
  showCompanyFields = true,
  onSuccess,
}) => {
  const { toast } = useToast();
  const contactMutation = useContactForm();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    // Open a blank tab synchronously to avoid popup blockers.
    // We'll navigate it to the Calendly URL after the async submit completes.
    let newTab: Window | null = null;
    try {
      newTab = window.open('', '_blank');
    } catch (e) {
      newTab = null;
    }

    try {
      await contactMutation.mutateAsync(data);
      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you as soon as possible.",
      });

      const serviceMap: Record<string, string> = {
        'software-development': 'https://calendly.com/3qscpa/software-development-review',
        'digital-marketing': 'https://calendly.com/3qscpa/digital-marketing-audit',
        'consulting': 'https://calendly.com/3qscpa/new-meeting',
        'support': 'https://calendly.com/3qscpa/pos-system-demo',
        'other': 'https://calendly.com/3qscpa/new-meeting',
      };

      const chosenService = (data.primaryNeed && serviceMap[data.primaryNeed])
        ? serviceMap[data.primaryNeed]
        : serviceMap['consulting'];

      // Build prefill query params supported by Calendly: name, email and a1 for phone
      const params = new URLSearchParams();
      if (data.fullName) params.set('name', data.fullName);
      if (data.email) params.set('email', data.email);
      if (data.phoneNumber) params.set('a1', data.phoneNumber);

      const calendlyUrl = `${chosenService}${params.toString() ? `?${params.toString()}` : ''}`;

      // Navigate the previously opened tab (if any) to the Calendly URL to avoid popup blockers.
      if (newTab) {
        try {
          newTab.location.href = calendlyUrl;
        } catch (e) {
          // Some browsers restrict setting location on windows opened with an empty URL.
          // Fallback to opening a new tab in that case.
          window.open(calendlyUrl, '_blank');
        }
      } else {
        // If we couldn't open a blank tab earlier, try opening it now (may be blocked).
        try {
          window.open(calendlyUrl, '_blank');
        } catch (e) {
          // ignore
        }
      }

      reset();
      onSuccess?.();
    } catch (error) {
      toast({
        title: "Error sending message",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name *</Label>
              <Input
                id="fullName"
                {...register('fullName')}
                placeholder="Your full name"
                className={errors.fullName ? 'border-red-500 animate-shake' : ''}
              />
              {errors.fullName && (
                <p className="text-sm text-red-500 animate-fade-in">{errors.fullName.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                {...register('email')}
                placeholder="your.email@example.com"
                className={errors.email ? 'border-red-500 animate-shake' : ''}
              />
              {errors.email && (
                <p className="text-sm text-red-500 animate-fade-in">{errors.email.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phoneNumber">Phone Number</Label>
              <Input
                id="phoneNumber"
                type="tel"
                {...register('phoneNumber')}
                placeholder="+1 (555) 123-4567"
              />
            </div>

            {showCompanyFields && (
              <div className="space-y-2">
                <Label htmlFor="companyName">Company Name</Label>
                <Input
                  id="companyName"
                  {...register('companyName')}
                  placeholder="Your company name"
                />
              </div>
            )}
          </div>

          {showCompanyFields && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="businessType">Business Type</Label>
                <Select {...register('businessType')}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select business type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="startup">Startup</SelectItem>
                    <SelectItem value="small-business">Small Business</SelectItem>
                    <SelectItem value="enterprise">Enterprise</SelectItem>
                    <SelectItem value="non-profit">Non-Profit</SelectItem>
                    <SelectItem value="government">Government</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="primaryNeed">Primary Need</Label>
                <Select {...register('primaryNeed')}>
                  <SelectTrigger>
                    <SelectValue placeholder="What do you need help with?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="software-development">Software Development</SelectItem>
                    <SelectItem value="digital-marketing">Digital Marketing</SelectItem>
                    <SelectItem value="consulting">Consulting</SelectItem>
                    <SelectItem value="support">Support</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              {...register('message')}
              placeholder="Tell us about your project or how we can help you..."
              rows={4}
            />
          </div>

          <Button
            type="submit"
            className="w-full"
            loading={contactMutation.isPending}
            loadingText="Sending..."
            disabled={contactMutation.isPending}
          >
            Send Message
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
