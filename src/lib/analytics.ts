import { track } from '@vercel/analytics/react';

export type AnalyticsEventName =
  | 'cta_start_project'
  | 'cta_whatsapp'
  | 'cta_email'
  | 'brief_submit';

/**
 * Fires cookieless Vercel Analytics custom events in production builds only.
 * Never pass personal data (name, phone number, email, or message text).
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  properties?: Record<string, string | number | boolean | null>
): void {
  if (!import.meta.env.PROD) return;
  track(eventName, properties);
}
