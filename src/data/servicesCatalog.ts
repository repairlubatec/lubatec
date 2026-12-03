export const SERVICE_REQUEST_EVENT = 'lubatech:service-request';

export const servicesCatalog = [
  {
    id: 'landing',
    titleKey: 'services.landing.title',
    descriptionKey: 'services.landing.description',
    price: 249,
    budget: '1',
  },
  {
    id: 'websites',
    titleKey: 'services.websites.title',
    descriptionKey: 'services.websites.description',
    price: 499,
    budget: '1',
  },
  {
    id: 'ecommerce',
    titleKey: 'services.ecommerce.title',
    descriptionKey: 'services.ecommerce.description',
    price: 699,
    budget: '1',
  },
  {
    id: 'systems',
    titleKey: 'services.systems.title',
    descriptionKey: 'services.systems.description',
    price: 999,
    budget: '1',
  },
  {
    id: 'automation',
    titleKey: 'services.automation.title',
    descriptionKey: 'services.automation.description',
    price: 399,
    budget: '1',
  },
  {
    id: 'apps',
    titleKey: 'services.apps.title',
    descriptionKey: 'services.apps.description',
    price: 1499,
    budget: '2',
  },
  {
    id: 'desktop',
    titleKey: 'services.desktop.title',
    descriptionKey: 'services.desktop.description',
    price: 999,
    budget: '1',
  },
  {
    id: 'booking',
    titleKey: 'services.booking.title',
    descriptionKey: 'services.booking.description',
    price: 599,
    budget: '1',
  },
  {
    id: 'graphics',
    titleKey: 'services.graphics.title',
    descriptionKey: 'services.graphics.description',
    price: 199,
    budget: '1',
  },
] as const;

export type ServiceId = (typeof servicesCatalog)[number]['id'];

export const isServiceId = (value: unknown): value is ServiceId =>
  typeof value === 'string' && servicesCatalog.some((service) => service.id === value);
