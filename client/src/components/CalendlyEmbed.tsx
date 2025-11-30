import React from 'react';
import { CalendlyInline } from './CalendlyInline';

interface CalendlyEmbedProps {
  url: string;
  title?: string;
  description?: string;
  height?: number | string;
  className?: string;
  prefill?: {
    name?: string;
    email?: string;
  };
  utm?: Record<string, string>;
  showFallbackLink?: boolean;
  fallbackText?: string;
}

export const CalendlyEmbed: React.FC<CalendlyEmbedProps> = ({
  url,
  title,
  description,
  height = 700,
  className,
  prefill,
  utm,
  showFallbackLink = true,
  fallbackText = 'Open in Calendly',
}) => {
  const inlineStyle: React.CSSProperties =
    typeof height === 'number'
      ? { minWidth: 320, height }
      : { minWidth: 320, height: height as string };

  return (
    <section className={className} aria-label={title || 'Schedule a meeting'}>
      {(title || description) && (
        <header className="mb-4">
          {title && <h2 className="text-xl font-semibold">{title}</h2>}
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </header>
      )}

      <CalendlyInline url={url} style={inlineStyle} prefill={prefill} utm={utm} />

      {showFallbackLink && (
        <div className="mt-3 text-right">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline"
          >
            {fallbackText}
          </a>
        </div>
      )}
    </section>
  );
};

export default CalendlyEmbed;


