export const SERVICE_REQUEST_EVENT = 'lubatec:service-request';

/**
 * Preços de catálogo em duas moedas:
 * - Kz (Kwanzas) para o mercado angolano (idioma pt)
 * - USD reduzido para o mercado internacional (idioma en)
 * O cliente escolhe o serviço no formulário e a LubaTech executa com 50% de entrada.
 */
export const servicesCatalog = [
  {
    id: 'landing',
    titleKey: 'services.landing.title',
    descriptionKey: 'services.landing.description',
    priceKz: 250000,
    priceUsd: 80,
    depositPercent: 50,
    budget: '1',
  },
  {
    id: 'websites',
    titleKey: 'services.websites.title',
    descriptionKey: 'services.websites.description',
    priceKz: 500000,
    priceUsd: 150,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'ecommerce',
    titleKey: 'services.ecommerce.title',
    descriptionKey: 'services.ecommerce.description',
    priceKz: 900000,
    priceUsd: 280,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'systems',
    titleKey: 'services.systems.title',
    descriptionKey: 'services.systems.description',
    priceKz: 1200000,
    priceUsd: 380,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'automation',
    titleKey: 'services.automation.title',
    descriptionKey: 'services.automation.description',
    priceKz: 400000,
    priceUsd: 130,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'apps',
    titleKey: 'services.apps.title',
    descriptionKey: 'services.apps.description',
    priceKz: 1800000,
    priceUsd: 550,
    budget: '2',
    depositPercent: 50,
  },
  {
    id: 'desktop',
    titleKey: 'services.desktop.title',
    descriptionKey: 'services.desktop.description',
    priceKz: 1000000,
    priceUsd: 320,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'booking',
    titleKey: 'services.booking.title',
    descriptionKey: 'services.booking.description',
    priceKz: 600000,
    priceUsd: 190,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'graphics',
    titleKey: 'services.graphics.title',
    descriptionKey: 'services.graphics.description',
    priceKz: 150000,
    priceUsd: 60,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'seo',
    titleKey: 'services.seo.title',
    descriptionKey: 'services.seo.description',
    priceKz: 300000,
    priceUsd: 100,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'marketing',
    titleKey: 'services.marketing.title',
    descriptionKey: 'services.marketing.description',
    priceKz: 350000,
    priceUsd: 110,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'ai',
    titleKey: 'services.ai.title',
    descriptionKey: 'services.ai.description',
    priceKz: 700000,
    priceUsd: 220,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'maintenance',
    titleKey: 'services.maintenance.title',
    descriptionKey: 'services.maintenance.description',
    priceKz: 200000,
    priceUsd: 65,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'cloud',
    titleKey: 'services.cloud.title',
    descriptionKey: 'services.cloud.description',
    priceKz: 450000,
    priceUsd: 140,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'data',
    titleKey: 'services.data.title',
    descriptionKey: 'services.data.description',
    priceKz: 800000,
    priceUsd: 250,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'uiux',
    titleKey: 'services.uiux.title',
    descriptionKey: 'services.uiux.description',
    priceKz: 350000,
    priceUsd: 110,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'api',
    titleKey: 'services.api.title',
    descriptionKey: 'services.api.description',
    priceKz: 500000,
    priceUsd: 160,
    budget: '1',
    depositPercent: 50,
  },
] as const;

export type ServiceId = (typeof servicesCatalog)[number]['id'];

export const isServiceId = (value: unknown): value is ServiceId =>
  typeof value === 'string' && servicesCatalog.some((service) => service.id === value);

/** Retorna o preço formatado conforme o idioma/mercado. */
export const formatServicePrice = (
  service: (typeof servicesCatalog)[number],
  language: 'pt' | 'en'
): string => {
  if (language === 'pt') {
    return `${new Intl.NumberFormat('pt-AO').format(service.priceKz)} Kz`;
  }
  return `$${new Intl.NumberFormat('en-US').format(service.priceUsd)}`;
};

/** Retorna o valor da entrada (50%) formatado conforme o idioma. */
export const formatServiceDeposit = (
  service: (typeof servicesCatalog)[number],
  language: 'pt' | 'en'
): string => {
  if (language === 'pt') {
    const value = Math.round((service.priceKz * service.depositPercent) / 100);
    return `${new Intl.NumberFormat('pt-AO').format(value)} Kz`;
  }
  const value = Math.round((service.priceUsd * service.depositPercent) / 100);
  return `$${new Intl.NumberFormat('en-US').format(value)}`;
};
