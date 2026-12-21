export type AnalyticsEventName =
  | 'cta_start_project'
  | 'cta_whatsapp'
  | 'cta_email'
  | 'brief_submit';

const CF_BEACON_SRC = 'https://static.cloudflareinsights.com/beacon.min.js';

/**
 * Loads Cloudflare Web Analytics (cookieless pageviews & Web Vitals) in production builds only,
 * deferred after initial paint, and strictly when VITE_CF_ANALYTICS_TOKEN is configured.
 * Cloudflare Web Analytics does not support custom event tracking.
 */
export function initAnalytics(): void {
  if (!import.meta.env.PROD || typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  const token = (import.meta.env.VITE_CF_ANALYTICS_TOKEN as string | undefined)?.trim();
  if (!token) return;
  if (document.querySelector('script[data-cf-beacon]')) return;

  const injectBeacon = () => {
    if (document.querySelector('script[data-cf-beacon]')) return;
    const script = document.createElement('script');
    script.defer = true;
    script.src = CF_BEACON_SRC;
    script.setAttribute('data-cf-beacon', JSON.stringify({ token }));
    document.head.appendChild(script);
  };

  if (document.readyState === 'complete') {
    window.setTimeout(injectBeacon, 0);
  } else {
    window.addEventListener(
      'load',
      () => {
        window.setTimeout(injectBeacon, 0);
      },
      { once: true }
    );
  }
}

/**
 * Safe no-op analytics event wrapper.
 * Retained so CTA call sites remain stable; Cloudflare Web Analytics has no custom events API.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  properties?: Record<string, string | number | boolean | null>
): void {
  void eventName;
  void properties;
}
