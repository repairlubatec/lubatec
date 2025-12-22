import { useLanguage } from '@/contexts/LanguageContext';
import { Smartphone, Globe, Lightbulb, Building2, Package, ShoppingCart, CalendarCheck, Palette } from 'lucide-react';

const Services = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: Smartphone,
      titleKey: 'services.apps.title',
      descKey: 'services.apps.description',
    },
    {
      icon: Globe,
      titleKey: 'services.websites.title',
      descKey: 'services.websites.description',
    },
    {
      icon: ShoppingCart,
      titleKey: 'services.ecommerce.title',
      descKey: 'services.ecommerce.description',
    },
    {
      icon: CalendarCheck,
      titleKey: 'services.booking.title',
      descKey: 'services.booking.description',
    },
    {
      icon: Palette,
      titleKey: 'services.graphics.title',
      descKey: 'services.graphics.description',
    },
    {
      icon: Lightbulb,
      titleKey: 'services.digital.title',
      descKey: 'services.digital.description',
    },
    {
      icon: Building2,
      titleKey: 'services.business.title',
      descKey: 'services.business.description',
    },
    {
      icon: Package,
      titleKey: 'services.software.title',
      descKey: 'services.software.description',
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-32 gradient-hero">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            {t('services.title')}
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
            {t('services.subtitle')}
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {services.map((service) => (
            <div
              key={service.titleKey}
              className="group relative p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover-lift"
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="text-primary" size={28} />
              </div>

              {/* Content */}
              <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                {t(service.titleKey)}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {t(service.descKey)}
              </p>

              {/* Hover line */}
              <div className="absolute bottom-0 left-8 right-8 h-1 bg-gradient-to-r from-primary to-primary/50 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
