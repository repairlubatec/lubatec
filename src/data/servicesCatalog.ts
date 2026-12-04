export const SERVICE_REQUEST_EVENT = 'lubatec:service-request';

/**
 * Catálogo de serviços da LubaTech.
 * - Kz (Kwanzas) para o mercado angolano (idioma pt)
 * - USD reduzido para o mercado internacional (idioma en)
 * O cliente escolhe o serviço no formulário e a LubaTech executa com 50% de entrada.
 *
 * `category` agrupa os serviços na apresentação:
 * - 'apps': aplicativos móveis (Android, iOS, etc.)
 * - 'services': outros serviços digitais
 */
export const servicesCatalog = [
  // ─── Aplicativos ───
  {
    id: 'app-android-basic',
    category: 'apps',
    titleKey: 'services.appAndroidBasic.title',
    descriptionKey: 'services.appAndroidBasic.description',
    priceKz: 75000,
    priceUsd: 30,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'app-ios-basic',
    category: 'apps',
    titleKey: 'services.appIosBasic.title',
    descriptionKey: 'services.appIosBasic.description',
    priceKz: 85000,
    priceUsd: 35,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'app-android-ios',
    category: 'apps',
    titleKey: 'services.appAndroidIos.title',
    descriptionKey: 'services.appAndroidIos.description',
    priceKz: 120000,
    priceUsd: 45,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'app-empresarial',
    category: 'apps',
    titleKey: 'services.appEmpresarial.title',
    descriptionKey: 'services.appEmpresarial.description',
    priceKz: 180000,
    priceUsd: 65,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'app-painel',
    category: 'apps',
    titleKey: 'services.appPainel.title',
    descriptionKey: 'services.appPainel.description',
    priceKz: 250000,
    priceUsd: 90,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'app-avancado',
    category: 'apps',
    titleKey: 'services.appAvancado.title',
    descriptionKey: 'services.appAvancado.description',
    priceKz: 350000,
    priceUsd: 120,
    budget: '2',
    depositPercent: 50,
  },

  // ─── Outros serviços digitais ───
  {
    id: 'landing',
    category: 'services',
    titleKey: 'services.landing.title',
    descriptionKey: 'services.landing.description',
    priceKz: 25000,
    priceUsd: 80,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'website-institucional',
    category: 'services',
    titleKey: 'services.websiteInstitucional.title',
    descriptionKey: 'services.websiteInstitucional.description',
    priceKz: 45000,
    priceUsd: 150,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'website-empresarial',
    category: 'services',
    titleKey: 'services.websiteEmpresarial.title',
    descriptionKey: 'services.websiteEmpresarial.description',
    priceKz: 65000,
    priceUsd: 180,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'loja-virtual',
    category: 'services',
    titleKey: 'services.lojaVirtual.title',
    descriptionKey: 'services.lojaVirtual.description',
    priceKz: 85000,
    priceUsd: 280,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'booking',
    category: 'services',
    titleKey: 'services.booking.title',
    descriptionKey: 'services.booking.description',
    priceKz: 60000,
    priceUsd: 190,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'sistema-gestao',
    category: 'services',
    titleKey: 'services.sistemaGestao.title',
    descriptionKey: 'services.sistemaGestao.description',
    priceKz: 120000,
    priceUsd: 250,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'sistema-erp',
    category: 'services',
    titleKey: 'services.sistemaErp.title',
    descriptionKey: 'services.sistemaErp.description',
    priceKz: 250000,
    priceUsd: 380,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'automation',
    category: 'services',
    titleKey: 'services.automation.title',
    descriptionKey: 'services.automation.description',
    priceKz: 400000,
    priceUsd: 130,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'desktop',
    category: 'services',
    titleKey: 'services.desktop.title',
    descriptionKey: 'services.desktop.description',
    priceKz: 1000000,
    priceUsd: 320,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'graphics',
    category: 'services',
    titleKey: 'services.graphics.title',
    descriptionKey: 'services.graphics.description',
    priceKz: 150000,
    priceUsd: 60,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'seo',
    category: 'services',
    titleKey: 'services.seo.title',
    descriptionKey: 'services.seo.description',
    priceKz: 300000,
    priceUsd: 100,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'marketing',
    category: 'services',
    titleKey: 'services.marketing.title',
    descriptionKey: 'services.marketing.description',
    priceKz: 350000,
    priceUsd: 110,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'ai',
    category: 'services',
    titleKey: 'services.ai.title',
    descriptionKey: 'services.ai.description',
    priceKz: 700000,
    priceUsd: 220,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'maintenance',
    category: 'services',
    titleKey: 'services.maintenance.title',
    descriptionKey: 'services.maintenance.description',
    priceKz: 200000,
    priceUsd: 65,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'cloud',
    category: 'services',
    titleKey: 'services.cloud.title',
    descriptionKey: 'services.cloud.description',
    priceKz: 450000,
    priceUsd: 140,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'data',
    category: 'services',
    titleKey: 'services.data.title',
    descriptionKey: 'services.data.description',
    priceKz: 800000,
    priceUsd: 250,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'uiux',
    category: 'services',
    titleKey: 'services.uiux.title',
    descriptionKey: 'services.uiux.description',
    priceKz: 350000,
    priceUsd: 110,
    budget: '1',
    depositPercent: 50,
  },
  {
    id: 'api',
    category: 'services',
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
