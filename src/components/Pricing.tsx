import { ArrowRight, ArrowUpRight, Check, CreditCard, Landmark, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { checkoutPlan, isPaymentConfigured, PlanId } from '@/lib/payments';

const Pricing = () => {
  const { t, language } = useLanguage();
  const { toast } = useToast();

  const handleCheckout = (plan: PlanId) => {
    checkoutPlan(plan, () => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      toast({ title: t('pricing.custom'), description: t('hero.cta.quote') });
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
    <section id="pricing" className="bg-white py-24 text-[#101828] lg:py-32">
      <div className="site-container">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end">
          <div>
            <p className="section-kicker text-[#2563eb]">
              <span className="text-[#667085]">04</span>
              {t('nav.pricing')}
            </p>
            <h2 className="section-title mt-5 max-w-2xl">{t('pricing.title')}</h2>
          </div>
          <p className="max-w-lg text-base leading-7 text-[#667085] lg:justify-self-end">{t('pricing.subtitle')}</p>
        </div>

        <div className="mt-14 grid items-stretch gap-5 lg:mt-16 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.id}
              className={`relative flex flex-col rounded-2xl border p-7 sm:p-8 ${
                plan.popular
                  ? 'border-[#101828] bg-[#101828] text-white shadow-[0_24px_60px_rgba(16,24,40,0.14)]'
                  : 'border-[#dfe3e8] bg-white'
              }`}
            >
              {plan.popular && (
                <span className="absolute right-6 top-6 rounded-full bg-[#2563eb] px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-white">
                  {t('pricing.popular')}
                </span>
              )}

              <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${plan.popular ? 'text-[#84adff]' : 'text-[#2563eb]'}`}>
                {t(plan.nameKey)}
              </p>
              <div className="mt-8 flex items-end gap-2">
                <span className="font-heading text-[2.8rem] font-semibold leading-none tracking-[-0.055em]">{t(plan.priceKey)}</span>
              </div>
              <p className={`mt-3 text-xs ${plan.popular ? 'text-white/60' : 'text-[#667085]'}`}>{t(plan.periodKey)}</p>
              <p className={`mt-6 min-h-[72px] text-sm leading-6 ${plan.popular ? 'text-white/60' : 'text-[#667085]'}`}>
                {t(plan.descKey)}
              </p>

              <div className={`my-7 h-px ${plan.popular ? 'bg-white/10' : 'bg-[#eaecf0]'}`} />

              <ul className="mb-8 flex-1 space-y-3.5">
                {plan.features.map((feature) => (
                  <li key={feature} className={`flex items-start gap-3 text-sm leading-5 ${plan.popular ? 'text-white/70' : 'text-[#475467]'}`}>
                    <Check size={16} className={`mt-0.5 shrink-0 ${plan.popular ? 'text-[#84adff]' : 'text-[#2563eb]'}`} strokeWidth={2.2} />
                    <span>{t(feature)}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => handleCheckout(plan.id)}
                className={`group flex h-12 w-full items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-all ${
                  plan.popular
                    ? 'bg-white text-[#101828] hover:bg-[#dbe7ff]'
                    : 'border border-[#101828] bg-transparent text-[#101828] hover:bg-[#101828] hover:text-white'
                }`}
              >
                {t('pricing.cta')}
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </button>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#f2f4f7] px-6 py-6 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="font-heading text-lg font-semibold tracking-[-0.025em]">{t('pricing.custom')}</p>
            <p className="mt-2 flex items-center gap-2 text-xs text-[#667085]">
              <ShieldCheck size={15} className="text-[#2563eb]" />
              {t('pricing.secure')}
            </p>
          </div>
          <a href="#contact" className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#2563eb]">
            {t('pricing.custom.cta')}
            <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        {!isPaymentConfigured() && (
          <p className="mt-5 text-center text-xs text-[#667085]">
            {t('pricing.configuration')}
          </p>
        )}

        {/* Métodos de pagamento */}
        <div className="mt-12 rounded-2xl border border-[#dfe3e8] bg-[#f9fafb] p-6 sm:p-8">
          <h3 className="font-heading text-lg font-semibold tracking-[-0.025em]">{t('pricing.payments.title')}</h3>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-[#eaecf0] bg-white p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eff4ff] text-[#2563eb]">
                  <Landmark size={19} strokeWidth={1.8} />
                </span>
                <p className="font-heading text-sm font-semibold text-[#101828]">{t('pricing.payments.kz')}</p>
              </div>
              <div className="mt-4 rounded-lg bg-[#f2f4f7] px-4 py-3">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-[#667085]">IBAN</p>
                <p className="mt-1 break-all font-mono text-base font-semibold text-[#101828]">0055 0000 8438 8152 1019 5</p>
                <p className="mt-1 text-sm text-[#475467]">Repair Lubatec</p>
              </div>
              <p className="mt-3 text-xs leading-5 text-[#667085]">{t('pricing.payments.kz.note')}</p>
            </div>

            <div className="rounded-xl border border-[#eaecf0] bg-white p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eff4ff] text-[#2563eb]">
                  <CreditCard size={19} strokeWidth={1.8} />
                </span>
                <p className="font-heading text-sm font-semibold text-[#101828]">{t('pricing.payments.international')}</p>
              </div>
              <div className="mt-4 rounded-lg bg-[#f2f4f7] px-4 py-3">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-[#667085]">Payoneer</p>
                <p className="mt-1 text-base font-semibold text-[#101828]">{language === 'pt' ? 'Pagamento seguro internacional' : 'Secure international payment'}</p>
                <p className="mt-1 text-sm text-[#475467]">repairlubatec@gmail.com</p>
              </div>
              <p className="mt-3 text-xs leading-5 text-[#667085]">{t('pricing.payments.international.note')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
