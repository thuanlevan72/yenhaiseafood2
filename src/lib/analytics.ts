declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackPageView(path: string, title?: string): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  const ga4Id = import.meta.env.VITE_GA4_MEASUREMENT_ID;
  if (!ga4Id) return;
  window.gtag('config', ga4Id, {
    page_path: path,
    page_title: title || document.title
  });
}

export function trackConversionEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', eventName, params || {});
}
