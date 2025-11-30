import React, { useEffect, useRef } from 'react';

interface CalendlyInlineProps {
  url: string;
  style?: React.CSSProperties;
  prefill?: {
    name?: string;
    email?: string;
  };
  utm?: Record<string, string>;
}

export const CalendlyInline: React.FC<CalendlyInlineProps> = ({ url, style, prefill, utm }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Ensure Calendly widget CSS is present
    let css = document.getElementById('calendly-widget-css') as HTMLLinkElement | null;
    if (!css) {
      css = document.createElement('link');
      css.id = 'calendly-widget-css';
      css.rel = 'stylesheet';
      css.href = 'https://assets.calendly.com/assets/external/widget.css';
      document.head.appendChild(css);
    }

    // Ensure Calendly widget script is present
    let script = document.getElementById('calendly-widget-script') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'calendly-widget-script';
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      document.body.appendChild(script);
    }

    // When Calendly runtime becomes available, initialize the inline widget
    const tryInit = () => {
      const calendly = (window as any).Calendly;
      if (!containerRef.current) return;

      // Clean container
      containerRef.current.innerHTML = '';

      if (calendly && typeof calendly.initInlineWidget === 'function') {
        try {
          calendly.initInlineWidget({
            url,
            parentElement: containerRef.current,
            prefill: prefill || {},
            utm: utm || undefined,
            styles: { height: '700px' }
          });
        } catch (e) {
          // Fallback to data-url div if init fails
          containerRef.current.setAttribute('data-url', url);
          containerRef.current.className = 'calendly-inline-widget';
        }
      } else {
        // If Calendly not ready, fallback to data-url and let script handle it when loaded
        containerRef.current.setAttribute('data-url', url);
        containerRef.current.className = 'calendly-inline-widget';
      }
    };

    // Try init immediately and also when script loads
    tryInit();
    const onScriptLoad = () => tryInit();
    script.addEventListener('load', onScriptLoad);

    return () => {
      // cleanup
      script && script.removeEventListener('load', onScriptLoad);
      if (containerRef.current) containerRef.current.innerHTML = '';
    };
  }, [url]);

  return (
    <div>
      <div ref={containerRef} style={style || { minWidth: 320, height: 700 }} />
    </div>
  );
};

export default CalendlyInline;
