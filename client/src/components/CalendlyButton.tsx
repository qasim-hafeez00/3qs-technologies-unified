import React from 'react';
import { Button } from './ui/button';

interface CalendlyButtonProps {
  url: string; // Public Calendly scheduling URL (e.g. https://calendly.com/your-username/30min)
  text?: string;
  className?: string;
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  loading?: boolean;
}

export const CalendlyButton: React.FC<CalendlyButtonProps> = ({ 
  url, 
  text = 'Schedule a meeting', 
  className,
  variant = 'default',
  size = 'default',
  loading = false
}) => {
  const openCalendly = () => {
    // Open Calendly scheduling page in a new tab/window
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <Button
      type="button"
      onClick={openCalendly}
      className={className}
      variant={variant}
      size={size}
      loading={loading}
      aria-label="Schedule a meeting"
    >
      {text}
    </Button>
  );
};

export default CalendlyButton;
