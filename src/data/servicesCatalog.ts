export const SERVICE_REQUEST_EVENT = 'lubatech:service-request';

export const servicesCatalog = [
  {
    id: 'landing',
    titleKey: 'services.landing.title',
    descriptionKey: 'services.landing.description',
    price: 399,
    depositPercent: 50,
    budget: '1',
  },
  {
    id: 'websites',
    titleKey: 'services.websites.title',
    descriptionKey: 'services.websites.description',
    price: 799,
    depositPercent: 50,
    budget: '1',
  },
  {
    id: 'ecommerce',
    titleKey: 'services.ecommerce.title',
    descriptionKey: 'services.ecommerce.description',
    price: 1299,
    depositPercent: 50,
    budget: '1',
  },
  {
    id: 'systems',
    titleKey: 'services.systems.title',
    descriptionKey: 'services.systems.description',
    price: 1799,
    depositPercent: 50,
    budget: '1',
  },
  {
    id: 'automation',
    titleKey: 'services.automation.title',
    descriptionKey: 'services.automation.description',
    price: 599,
    depositPercent: 50,
    budget: '1',
  },
  {
    id: 'apps',
    titleKey: 'services.apps.title',
    descriptionKey: 'services.apps.description',
    price: 2499,
    depositPercent: 50,
    budget: '2',
  },
  {
    id: 'desktop',
    titleKey: 'services.desktop.title',
    descriptionKey: 'services.desktop.description',
    price: 1499,
    depositPercent: 50,
    budget: '1',
  },
  {
    id: 'booking',
    titleKey: 'services.booking.title',
    descriptionKey: 'services.booking.description',
    price: 899,
    depositPercent: 50,
    budget: '1',
  },
  {
    id: 'graphics',
    titleKey: 'services.graphics.title',
    descriptionKey: 'services.graphics.description',
    price: 349,
    depositPercent: 50,
    budget: '1',
  },
] as const;

export type ServiceId = (typeof servicesCatalog)[number]['id'];

export const isServiceId = (value: unknown): value is ServiceId =>
  typeof value === 'string' && servicesCatalog.some((service) => service.id === value);
