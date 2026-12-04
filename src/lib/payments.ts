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

/**
 * Links de checkout por serviço (opcionais).
 * Serviços sem link configurado caem no formulário de contato.
 * Use Partial para permitir adicionar apenas os que têm link Payoneer.
 */
const PAYONEER_SERVICE_LINKS: Partial<Record<ServiceId, string>> = {
  'app-android-basic': env.VITE_PAYONEER_URL_APP_ANDROID_BASIC || '',
  'app-ios-basic': env.VITE_PAYONEER_URL_APP_IOS_BASIC || '',
  'app-android-ios': env.VITE_PAYONEER_URL_APP_ANDROID_IOS || '',
  'app-empresarial': env.VITE_PAYONEER_URL_APP_EMPRESARIAL || '',
  'app-painel': env.VITE_PAYONEER_URL_APP_PAINEL || '',
  'app-avancado': env.VITE_PAYONEER_URL_APP_AVANCADO || '',
  landing: env.VITE_PAYONEER_URL_LANDING || '',
  'website-institucional': env.VITE_PAYONEER_URL_WEBSITE_INSTITUCIONAL || '',
  'website-empresarial': env.VITE_PAYONEER_URL_WEBSITE_EMPRESARIAL || '',
  'loja-virtual': env.VITE_PAYONEER_URL_LOJA_VIRTUAL || '',
  booking: env.VITE_PAYONEER_URL_BOOKING || '',
  'sistema-gestao': env.VITE_PAYONEER_URL_SISTEMA_GESTAO || '',
  'sistema-erp': env.VITE_PAYONEER_URL_SISTEMA_ERP || '',
  automation: env.VITE_PAYONEER_URL_AUTOMATION || '',
  desktop: env.VITE_PAYONEER_URL_DESKTOP || '',
  graphics: env.VITE_PAYONEER_URL_GRAPHICS || '',
  seo: env.VITE_PAYONEER_URL_SEO || '',
  marketing: env.VITE_PAYONEER_URL_MARKETING || '',
  ai: env.VITE_PAYONEER_URL_AI || '',
  maintenance: env.VITE_PAYONEER_URL_MAINTENANCE || '',
  cloud: env.VITE_PAYONEER_URL_CLOUD || '',
  data: env.VITE_PAYONEER_URL_DATA || '',
  uiux: env.VITE_PAYONEER_URL_UIUX || '',
  api: env.VITE_PAYONEER_URL_API || '',
};

export const isPaymentConfigured = (): boolean =>
  Object.values(PAYONEER_PLAN_LINKS).some(Boolean);

function openPaymentLink(url: string | undefined, onNotConfigured?: () => void): void {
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
