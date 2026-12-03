import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import {
  Globe,
  Workflow,
  Smartphone,
  CreditCard,
  ShoppingCart,
  CalendarCheck,
  Palette,
  ArrowRight,
} from 'lucide-react';

const Services = () => {
  const { t } = useLanguage();

  const coreServices = [
    {
      icon: Globe,
      titleKey: 'services.websites.title',
      descKey: 'services.websites.description',
      tagKey: 'services.websites.tag',
      featured: true,
    },
    {
      icon: Workflow,
      titleKey: 'services.automation.title',
      descKey: 'services.automation.description',
      tagKey: 'services.automation.tag',
      featured: true,
    },
    {
      icon: Smartphone,
      titleKey: 'services.apps.title',
      descKey: 'services.apps.description',
      tagKey: 'services.apps.tag',
      featured: true,
    },
    {
      icon: CreditCard,
      titleKey: 'services.payments.title',
      descKey: 'services.payments.description',
      tagKey: 'services.payments.tag',
      featured: true,
    },
  ];

  const extraServices = [
    { icon: ShoppingCart, titleKey: 'services.ecommerce.title', descKey: 'services.ecommerce.description' },
    { icon: CalendarCheck, titleKey: 'services.booking.title', descKey: 'services.booking.description' },
    { icon: Palette, titleKey: 'services.graphics.title', descKey: 'services.graphics.description' },
  ];

  return (
    <section id="services" className="py-20 lg:py-32 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">
            {t('services.title')}
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
            {t('services.subtitle')}
          </h2>
        </div>

        {/* Core Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-7xl mx-auto">
          {coreServices.map((service) => (
            <div
              key={service.titleKey}
              className="group relative p-7 rounded-2xl bg-card border border-border/70 hover:border-primary/40 transition-all duration-300 hover-lift flex flex-col"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-5 shadow-soft group-hover:shadow-glow transition-shadow duration-300">
                <service.icon className="text-primary-foreground" size={24} />
              </div>

              {/* Content */}
              <h3 className="font-heading text-lg font-bold text-foreground mb-3">
                {t(service.titleKey)}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
                {t(service.descKey)}
              </p>

              {/* Price tag */}
              <span className="inline-flex items-center self-start bg-accent text-accent-foreground text-xs font-bold px-3 py-1.5 rounded-full border border-primary/20">
                {t(service.tagKey)}
              </span>

              {/* Hover line */}
              <div className="absolute bottom-0 left-7 right-7 h-px bg-gradient-to-r from-primary to-violet-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </div>
          ))}
        </div>

        {/* Extra services */}
        <div className="grid sm:grid-cols-3 gap-5 max-w-5xl mx-auto mt-6">
          {extraServices.map((service) => (
            <div
              key={service.titleKey}
              className="group flex items-start gap-4 p-6 rounded-2xl bg-card/50 border border-border/50 hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-lg bg-secondary flex items-center justify-center shrink-0 group-hover:bg-accent transition-colors">
                <service.icon className="text-primary" size={20} />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-foreground mb-1.5">{t(service.titleKey)}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{t(service.descKey)}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <a href="#contact">
            <Button size="lg" variant="outline" className="border-border/70 hover:border-primary/50 bg-card/50 backdrop-blur group">
              {t('hero.cta.quote')}
              <ArrowRight size={17} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
