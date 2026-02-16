import { AppSalesData } from '@/data/appSalesData';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

interface Props {
  app: AppSalesData;
  language: 'pt' | 'en';
}

const AppLandingPricing = ({ app, language }: Props) => {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            {language === 'pt' ? 'Planos e Preços' : 'Plans & Pricing'}
          </h2>
          <p className="text-muted-foreground text-lg">
            {language === 'pt'
              ? 'Escolha o plano ideal para si.'
              : 'Choose the ideal plan for you.'}
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {app.plans.map((plan, i) => (
            <div
              key={i}
              className={`relative rounded-2xl p-6 border transition-all duration-300 ${
                plan.highlighted
                  ? `bg-gradient-to-br ${app.colorFrom} ${app.colorTo} text-white border-transparent shadow-xl scale-105`
                  : 'bg-card border-border/50 hover:shadow-card'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-foreground text-xs font-bold px-4 py-1 rounded-full shadow">
                  {language === 'pt' ? '⭐ Popular' : '⭐ Popular'}
                </div>
              )}
              <h3 className={`font-heading text-lg font-bold mb-1 ${plan.highlighted ? 'text-white' : 'text-foreground'}`}>
                {plan.name[language]}
              </h3>
              <div className="mb-4">
                <span className={`text-3xl font-bold ${plan.highlighted ? 'text-white' : 'text-foreground'}`}>
                  {plan.price}
                </span>
                <span className={`text-sm ${plan.highlighted ? 'text-white/70' : 'text-muted-foreground'}`}>
                  {plan.period[language]}
                </span>
              </div>
              <ul className="space-y-3 mb-6">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm">
                    <Check className={`h-4 w-4 mt-0.5 shrink-0 ${plan.highlighted ? 'text-white' : 'text-primary'}`} />
                    <span className={plan.highlighted ? 'text-white/90' : 'text-muted-foreground'}>
                      {f[language]}
                    </span>
                  </li>
                ))}
              </ul>
              <Button
                className={`w-full ${
                  plan.highlighted
                    ? 'bg-white text-foreground hover:bg-white/90'
                    : ''
                }`}
                variant={plan.highlighted ? 'default' : 'outline'}
              >
                {language === 'pt' ? 'Começar Agora' : 'Get Started'}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AppLandingPricing;
