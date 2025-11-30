import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

// Form types
export interface ContactFormData {
  fullName: string;
  email: string;
  phoneNumber?: string;
  companyName?: string;
  businessType?: string;
  primaryNeed?: string;
  message?: string;
}

export interface NewsletterFormData {
  email: string;
  firstName?: string;
  lastName?: string;
}

export interface FormSubmission {
  id: number;
  formType: string;
  formData: string;
  ipAddress?: string;
  userAgent?: string;
  status: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface NewsletterSubscription {
  id: number;
  email: string;
  firstName?: string;
  lastName?: string;
  isActive: boolean;
  subscribedAt: string;
  unsubscribedAt?: string;
}

// Form submission hooks
export const useContactForm = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await axios.post('/api/forms/contact', data);
      return response.data;
    },
    onSuccess: () => {
      // Invalidate form submissions query to refresh admin data
      queryClient.invalidateQueries({ queryKey: ['form-submissions'] });
    },
  });
};

export const useNewsletterForm = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: NewsletterFormData) => {
      const response = await axios.post('/api/forms/newsletter', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['form-submissions'] });
      queryClient.invalidateQueries({ queryKey: ['newsletter-subscriptions'] });
    },
  });
};

export const useGenericFormSubmission = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: { formType: string; formData: Record<string, any> }) => {
      const response = await axios.post('/api/forms/submission', {
        ...data,
        formData: JSON.stringify(data.formData),
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['form-submissions'] });
    },
  });
};

// Admin hooks for managing form submissions
export const useFormSubmissions = (formType?: string) => {
  return useQuery({
    queryKey: ['form-submissions', formType],
    queryFn: async () => {
      const params = formType ? { formType } : {};
      const response = await axios.get('/api/admin/submissions', { params });
      return response.data.submissions as FormSubmission[];
    },
  });
};

export const useFormSubmission = (id: number) => {
  return useQuery({
    queryKey: ['form-submission', id],
    queryFn: async () => {
      const response = await axios.get(`/api/admin/submissions/${id}`);
      return response.data.submission as FormSubmission;
    },
    enabled: !!id,
  });
};

export const useUpdateFormSubmissionStatus = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ 
      id, 
      status, 
      notes 
    }: { 
      id: number; 
      status: string; 
      notes?: string; 
    }) => {
      const response = await axios.put(`/api/admin/submissions/${id}/status`, {
        status,
        notes,
      });
      return response.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['form-submissions'] });
      queryClient.invalidateQueries({ queryKey: ['form-submission', variables.id] });
    },
  });
};

// Newsletter management hooks
export const useNewsletterSubscriptions = () => {
  return useQuery({
    queryKey: ['newsletter-subscriptions'],
    queryFn: async () => {
      const response = await axios.get('/api/admin/newsletter');
      return response.data.subscriptions as NewsletterSubscription[];
    },
  });
};

export const useUnsubscribeNewsletter = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (email: string) => {
      const response = await axios.post('/api/admin/newsletter/unsubscribe', { email });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['newsletter-subscriptions'] });
    },
  });
};

// Analytics hooks
export const useFormSubmissionStats = () => {
  return useQuery({
    queryKey: ['form-submission-stats'],
    queryFn: async () => {
      const response = await axios.get('/api/admin/analytics/submissions');
      return response.data.stats;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useNewsletterStats = () => {
  return useQuery({
    queryKey: ['newsletter-stats'],
    queryFn: async () => {
      const response = await axios.get('/api/admin/analytics/newsletter');
      return response.data.stats;
    },
    staleTime: 5 * 60 * 1000,
  });
};

// Utility functions
export const parseFormData = (formDataString: string): Record<string, any> => {
  try {
    return JSON.parse(formDataString);
  } catch {
    return {};
  }
};

export const formatFormSubmissionDate = (dateString: string): string => {
  return new Date(dateString).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};
