/**
 * International payments (USD) — Paddle / Lemon Squeezy
 *
 * How to activate:
 * 1. Create an account at https://paddle.com or https://lemonsqueezy.com
 *    (both accept sellers outside the USA and pay out via Payoneer/Wise/bank)
 * 2. Create your products/plans and copy the IDs below (or set them as
 *    VITE_PADDLE_VENDOR_ID / VITE_PADDLE_PRICE_* env vars in Vercel).
 * 3. Set PADDLE_VENDOR_ID and the price IDs — checkout opens automatically.
 *
 * While unconfigured, buttons gracefully fall back to the contact form.
 */

const env = import.meta.env as Record<string, string | undefined>;

export const PADDLE_VENDOR_ID = env.VITE_PADDLE_VENDOR_ID || '';

export type PlanId = 'essential' | 'growth' | 'premium';

const PADDLE_PRICE_IDS: Record<PlanId, string> = {
  essential: env.VITE_PADDLE_PRICE_ESSENTIAL || '',
  growth: env.VITE_PADDLE_PRICE_GROWTH || '',
  premium: env.VITE_PADDLE_PRICE_PREMIUM || '',
};

export const isPaymentConfigured = (): boolean =>
  Boolean(PADDLE_VENDOR_ID && Object.values(PADDLE_PRICE_IDS).some(Boolean));

declare global {
  interface Window {
    Paddle?: {
      Setup: (config: { vendor: number }) => void;
      Checkout: {
        open: (config: {
          items: Array<{ priceId: string; quantity: number }>;
          customData?: Record<string, string>;
        }) => void;
      };
    };
  }
}

let paddlePromise: Promise<void> | null = null;

function loadPaddle(): Promise<void> {
  if (window.Paddle) return Promise.resolve();
  if (paddlePromise) return paddlePromise;

  paddlePromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdn.paddle.com/paddle/v2/paddle.js';
    script.async = true;
    script.onload = () => {
      window.Paddle?.Setup({ vendor: Number(PADDLE_VENDOR_ID) });
      resolve();
    };
    script.onerror = () => reject(new Error('Failed to load Paddle'));
    document.head.appendChild(script);
  });

  return paddlePromise;
}

/**
 * Opens the secure Paddle checkout for a plan in USD.
 * Falls back to `onNotConfigured` when payments are not set up yet.
 */
export async function checkoutPlan(
  plan: PlanId,
  onNotConfigured?: () => void
): Promise<void> {
  const priceId = PADDLE_PRICE_IDS[plan];

  if (!PADDLE_VENDOR_ID || !priceId) {
    onNotConfigured?.();
    return;
  }

  try {
    await loadPaddle();
    window.Paddle?.Checkout.open({
      items: [{ priceId, quantity: 1 }],
      customData: { plan },
    });
  } catch (error) {
    console.error('Paddle checkout error:', error);
    onNotConfigured?.();
  }
}
