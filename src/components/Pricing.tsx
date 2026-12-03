import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Check, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';
import { checkoutPlan, isPaymentConfigured, PlanId } from '@/lib/payments';
import { useToast } from '@/hooks/use-toast';

const Pricing = () => {
  const { t } = useLanguage();
  const { toast } = useToast();

  const handleCheckout = (plan: PlanId) => {
    checkoutPlan(plan, () => {
      // Payments not configured yet → send to contact form
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      toast({
        title: t('pricing.custom'),
        description: t('hero.cta.quote'),
      });
    });
  };

  const plans = [
    {
      id: 'essential' as PlanId,
      nameKey: 'pricing.essential.name',
      priceKey: 'pricing.essential.price',
      periodKey: 'pricing.essential.period',
      descKey: 'pricing.essential.description',
      features: ['pricing.essential.f1', 'pricing.essential.f2', 'pricing.essential.f3', 'pricing.essential.f4', 'pricing.essential.f5', 'pricing.essential.f6'],
      popular: false,
    },
    {
      id: 'growth' as PlanId,
      nameKey: 'pricing.growth.name',
      priceKey: 'pricing.growth.price',
      periodKey: 'pricing.growth.period',
      descKey: 'pricing.growth.description',
      features: ['pricing.growth.f1', 'pricing.growth.f2', 'pricing.growth.f3', 'pricing.growth.f4', 'pricing.growth.f5', 'pricing.growth.f6', 'pricing.growth.f7'],
      popular: true,
    },
    {
      id: 'premium' as PlanId,
      nameKey: 'pricing.premium.name',
      priceKey: 'pricing.premium.price',
      periodKey: 'pricing.premium.period',
      descKey: 'pricing.premium.description',
      features: ['pricing.premium.f1', 'pricing.premium.f2', 'pricing.premium.f3', 'pricing.premium.f4', 'pricing.premium.f5', 'pricing.premium.f6'],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 lg:py-32 relative">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">
            {t('nav.pricing')}
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-5">
            {t('pricing.title')}
          </h2>
          <p className="text-muted-foreground text-lg">{t('pricing.subtitle')}</p>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-14 items-start">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-3xl p-8 flex flex-col transition-all duration-300 hover-lift ${
                plan.popular
                  ? 'bg-card border-2 border-primary/60 shadow-glow md:-mt-4 md:mb-4'
                  : 'bg-card border border-border/70 hover:border-primary/30'
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 gradient-primary text-primary-foreground text-xs font-bold px-4 py-2 rounded-full shadow-soft whitespace-nowrap">
                  <Sparkles size={13} />
                  {t('pricing.popular')}
                </div>
              )}

              {/* Plan header */}
              <div className="text-center mb-7">
                <h3 className="font-heading text-xl font-bold text-foreground mb-2">
                  {t(plan.nameKey)}
                </h3>
                <div className="mb-3">
                  <span className="text-4xl md:text-5xl font-extrabold text-gradient font-heading">
                    {t(plan.priceKey)}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">
                  {t(plan.periodKey)}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t(plan.descKey)}
                </p>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-accent flex items-center justify-center shrink-0">
                      <Check size={13} className="text-accent-foreground" />
                    </span>
                    <span className="text-muted-foreground">{t(feature)}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                onClick={() => handleCheckout(plan.id)}
                size="lg"
                className={`w-full h-12 group ${
                  plan.popular
                    ? 'gradient-primary shadow-soft hover:shadow-glow'
                    : 'bg-secondary hover:bg-accent text-foreground hover:text-accent-foreground border border-border/70'
                } transition-all duration-300`}
              >
                {t('pricing.cta')}
                <ArrowRight size={17} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          ))}
        </div>

        {/* Custom plan + security note */}
        <div className="text-center mt-12 space-y-4">
          <p className="text-muted-foreground">{t('pricing.custom')}</p>
          <a href="#contact">
            <Button variant="outline" size="lg" className="border-border/70 hover:border-primary/50 bg-card/50 backdrop-blur group">
              {t('pricing.custom.cta')}
              <ArrowRight size={17} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </a>
          <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground pt-2">
            <ShieldCheck size={16} className="text-primary" />
            {t('pricing.secure')}
          </p>
          {!isPaymentConfigured() && (
            <p className="text-xs text-amber-400/80">
              ⚙️ Pagamento online a ser configurado (Paddle) — use o formulário de contato.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
