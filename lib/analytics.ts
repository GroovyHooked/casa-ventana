export type AnalyticsEventName =
  | 'booking_modal_open'
  | 'booking_inquiry_submitted'
  | 'contact_email_click'
  | 'contact_phone_click';

declare global {
  interface Window {
    gtag?: (
      command: 'event',
      eventName: string,
      params?: Record<string, string | number | boolean>
    ) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

export function trackEvent(
  name: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === 'undefined') return;

  if (typeof window.gtag === 'function') {
    window.gtag('event', name, params);
    return;
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: name, ...params });
  }
}
