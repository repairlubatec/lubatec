import { ServiceId } from '@/data/servicesCatalog';

/**
 * Payoneer hosted payment links (USD).
 *
 * Create a reusable payment link for each plan/service in Payoneer and add its
 * public URL to the corresponding VITE_PAYONEER_URL_* environment variable.
 * Unconfigured items automatically fall back to the project contact form.
 */

const env = import.meta.env as Record<string, string | undefined>;

export type PlanId = 'essential' | 'growth' | 'premium';

const PAYONEER_PLAN_LINKS: Record<PlanId, string> = {
  essential: env.VITE_PAYONEER_URL_ESSENTIAL || '',
  growth: env.VITE_PAYONEER_URL_GROWTH || '',
  premium: env.VITE_PAYONEER_URL_PREMIUM || '',
};

const PAYONEER_SERVICE_LINKS: Record<ServiceId, string> = {
  landing: env.VITE_PAYONEER_URL_LANDING || '',
  websites: env.VITE_PAYONEER_URL_WEBSITES || '',
  ecommerce: env.VITE_PAYONEER_URL_ECOMMERCE || '',
  systems: env.VITE_PAYONEER_URL_SYSTEMS || '',
  automation: env.VITE_PAYONEER_URL_AUTOMATION || '',
  apps: env.VITE_PAYONEER_URL_APPS || '',
  desktop: env.VITE_PAYONEER_URL_DESKTOP || '',
  booking: env.VITE_PAYONEER_URL_BOOKING || '',
  graphics: env.VITE_PAYONEER_URL_GRAPHICS || '',
};

export const isPaymentConfigured = (): boolean =>
  Object.values(PAYONEER_PLAN_LINKS).some(Boolean);

function openPaymentLink(url: string, onNotConfigured?: () => void): void {
  if (!url) {
    onNotConfigured?.();
    return;
  }

  window.open(url, '_blank', 'noopener,noreferrer');
}

/** Opens the Payoneer hosted checkout for a plan in USD. */
export function checkoutPlan(plan: PlanId, onNotConfigured?: () => void): void {
  openPaymentLink(PAYONEER_PLAN_LINKS[plan], onNotConfigured);
}

/** Opens the Payoneer hosted checkout for a digital service in USD. */
export function checkoutService(service: ServiceId, onNotConfigured?: () => void): void {
  openPaymentLink(PAYONEER_SERVICE_LINKS[service], onNotConfigured);
}
