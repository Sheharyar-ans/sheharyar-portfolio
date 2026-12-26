// GA4 conversion tracking helper (safe in SSR and client builds)

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
  }
}

export function trackConversionEvent(
  eventName: 'demo_form_submit' | 'email_click' | 'whatsapp_click' | 'contact_form_submit',
  params: Record<string, string | number | boolean> = {}
) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}
