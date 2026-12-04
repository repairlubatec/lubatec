import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Building2,
  CalendarCheck,
  Cloud,
  Code2,
  Globe,
  LayoutDashboard,
  LayoutTemplate,
  Monitor,
  Palette,
  Search,
  Settings2,
  ShoppingCart,
  Smartphone,
  Store,
  TrendingUp,
  Wrench,
  Workflow,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { checkoutService } from '@/lib/payments';
import {
  SERVICE_REQUEST_EVENT,
  formatServiceDeposit,
  formatServicePrice,
  servicesCatalog,
  ServiceId,
} from '@/data/servicesCatalog';

const serviceIcons: Record<ServiceId, typeof Globe> = {
  'app-android-basic': Smartphone,
  'app-ios-basic': Smartphone,
  'app-android-ios': Smartphone,
  'app-empresarial': Building2,
  'app-painel': LayoutDashboard,
  'app-avancado': Smartphone,
  landing: LayoutTemplate,
  'website-institucional': Globe,
  'website-empresarial': Globe,
  'loja-virtual': ShoppingCart,
  booking: CalendarCheck,
  'sistema-gestao': LayoutDashboard,
  'sistema-erp': Store,
  automation: Workflow,
  desktop: Monitor,
  graphics: Palette,
  seo: Search,
  marketing: TrendingUp,
  ai: Bot,
  maintenance: Wrench,
  cloud: Cloud,
  data: BarChart3,
  uiux: Settings2,
  api: Code2,
};

const Services = () => {
  const { t, language } = useLanguage();
  const { toast } = useToast();

  const handleRequest = (service: ServiceId) => {
    void checkoutService(service, () => {
      window.dispatchEvent(new CustomEvent<ServiceId>(SERVICE_REQUEST_EVENT, { detail: service }));
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      toast({ title: t('services.requestReady'), description: t('services.requestReadyDescription') });
    });
  };

  const renderGroup = (category: 'apps' | 'services', headingKey: string, numberingOffset: number) => (
    <div className="mt-14 lg:mt-16">
      <div className="mb-6 flex items-center gap-4">
        <h3 className="font-heading text-lg font-semibold tracking-[-0.025em] text-[#101828]">{t(headingKey)}</h3>
        <div className="h-px flex-1 bg-[#eaecf0]" />
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {servicesCatalog.filter((s) => s.category === category).map((service, index) => {
          const Icon = serviceIcons[service.id];
          return (
            <article
              key={service.id}
              className="group flex flex-col rounded-2xl border border-[#dfe3e8] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#2563eb]/35 hover:shadow-[0_18px_50px_rgba(16,24,40,0.08)] sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#eff4ff] text-[#2563eb] transition-colors group-hover:bg-[#2563eb] group-hover:text-white">
                  <Icon size={21} strokeWidth={1.8} />
                </span>
                <span className="font-mono text-xs text-[#667085]">{String(numberingOffset + index + 1).padStart(2, '0')}</span>
              </div>

              <h4 className="mt-6 font-heading text-xl font-semibold tracking-[-0.03em] text-[#101828]">
                {t(service.titleKey)}
              </h4>
              <p className="mt-3 flex-1 text-sm leading-6 text-[#667085]">
                {t(service.descriptionKey)}
              </p>

              <div className="mt-7 border-t border-[#eaecf0] pt-5">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-[#667085]">
                  {t('services.from')}
                </p>
                <p className="mt-1 font-heading text-3xl font-semibold tracking-[-0.045em] text-[#101828]">
                  {formatServicePrice(service, language)}
                </p>
                <p className="mt-1 text-xs text-[#475467]">
                  {language === 'pt'
                    ? `Entrada: ${formatServiceDeposit(service, language)} para iniciar`
                    : `Deposit: ${formatServiceDeposit(service, language)} to start`}
                </p>
                <button
                  type="button"
                  onClick={() => handleRequest(service.id)}
                  className="group/button mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#101828] text-sm font-semibold text-[#101828] transition-colors hover:bg-[#101828] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] focus-visible:ring-offset-2"
                >
                  {t('services.request')}
                  <ArrowRight size={16} className="transition-transform group-hover/button:translate-x-1" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );

  return (
    <section id="services" className="bg-white py-24 text-[#101828] lg:py-32">
      <div className="site-container">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end">
          <div>
            <p className="section-kicker text-[#2563eb]">
              <span className="text-[#667085]">01</span>
              {t('services.title')}
            </p>
            <h2 className="section-title mt-5 max-w-2xl">{t('services.subtitle')}</h2>
          </div>
          <p className="max-w-lg text-base leading-7 text-[#667085] lg:justify-self-end">
            {t('services.description')}
          </p>
        </div>

        {renderGroup('apps', 'services.groupApps', 0)}
        {renderGroup('services', 'services.groupServices', servicesCatalog.filter((s) => s.category === 'apps').length)}

        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#f2f4f7] px-6 py-6 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="font-heading text-lg font-semibold tracking-[-0.025em]">{t('services.custom')}</p>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#667085]">{t('services.customDescription')}</p>
          </div>
          <a href="#contact" className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#2563eb]">
            {t('services.customCta')}
            <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
