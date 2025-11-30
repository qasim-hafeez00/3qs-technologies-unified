import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNewsletterForm } from '../../hooks/use-forms';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { useToast } from '../../hooks/use-toast';

const newsletterFormSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
});

type NewsletterFormData = z.infer<typeof newsletterFormSchema>;

interface NewsletterFormProps {
  className?: string;
  showNameFields?: boolean;
  placeholder?: string;
  buttonText?: string;
  onSuccess?: () => void;
}

export const NewsletterForm: React.FC<NewsletterFormProps> = ({
  className,
  showNameFields = false,
  placeholder = "Enter your email address",
  buttonText = "Subscribe",
  onSuccess,
}) => {
  const { toast } = useToast();
  const newsletterMutation = useNewsletterForm();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<NewsletterFormData>({
    resolver: zodResolver(newsletterFormSchema),
  });

  const onSubmit = async (data: NewsletterFormData) => {
    try {
      await newsletterMutation.mutateAsync(data);
      toast({
        title: "Successfully subscribed!",
        description: "Thank you for subscribing to our newsletter.",
      });
      reset();
      onSuccess?.();
    } catch (error) {
      toast({
        title: "Subscription failed",
        description: "Please try again or contact us if the problem persists.",
        variant: "destructive",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={className}>
      <div className="space-y-4">
        {showNameFields && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                {...register('firstName')}
                placeholder="First name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                {...register('lastName')}
                placeholder="Last name"
              />
            </div>
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="email">Email Address *</Label>
          <Input
            id="email"
            type="email"
            {...register('email')}
            placeholder={placeholder}
            className={errors.email ? 'border-red-500' : ''}
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        <Button
          type="submit"
          className="w-full"
          disabled={newsletterMutation.isPending}
        >
          {newsletterMutation.isPending ? 'Subscribing...' : buttonText}
        </Button>
      </div>
    </form>
  );
};

// Compact version for headers/footers
export const CompactNewsletterForm: React.FC<Omit<NewsletterFormProps, 'showNameFields'>> = ({
  className,
  placeholder = "Your email address",
  buttonText = "Subscribe",
  onSuccess,
}) => {
  const { toast } = useToast();
  const newsletterMutation = useNewsletterForm();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<NewsletterFormData>({
    resolver: zodResolver(newsletterFormSchema),
  });

  const onSubmit = async (data: NewsletterFormData) => {
    try {
      await newsletterMutation.mutateAsync(data);
      toast({
        title: "Successfully subscribed!",
        description: "Thank you for subscribing to our newsletter.",
      });
      reset();
      onSuccess?.();
    } catch (error) {
      toast({
        title: "Subscription failed",
        description: "Please try again or contact us if the problem persists.",
        variant: "destructive",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={className}>
      <div className="flex flex-col sm:flex-row gap-2">
        <Input
          type="email"
          {...register('email')}
          placeholder={placeholder}
          className={`flex-1 ${errors.email ? 'border-red-500' : ''}`}
        />
        <Button
          type="submit"
          disabled={newsletterMutation.isPending}
          className="whitespace-nowrap"
        >
          {newsletterMutation.isPending ? '...' : buttonText}
        </Button>
      </div>
      {errors.email && (
        <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
      )}
    </form>
  );
};
