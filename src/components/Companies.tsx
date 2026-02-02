import { useLanguage } from '@/contexts/LanguageContext';
import empregajaLogo from '@/assets/empregaja-logo.png';
import { useApps } from '@/hooks/useFinancialData';
import AppIcon from '@/components/admin/AppIcon';

const Companies = () => {
  const { t, language } = useLanguage();
  const { data: apps = [] } = useApps();

  const appMeta: Record<
    string,
    {
      descKey?: string;
      bgClass: string;
    }
  > = {
    shekinah: {
      descKey: 'companies.shekinah.description',
      bgClass: 'bg-gradient-to-br from-purple-50 to-violet-50',
    },
    'metafit-nutri': {
      descKey: 'companies.metafit.description',
      bgClass: 'bg-gradient-to-br from-sky-50 to-cyan-50',
    },
    ruralpro: {
      descKey: 'companies.ruralpro.description',
      bgClass: 'bg-gradient-to-br from-green-50 to-emerald-50',
    },
    'metafit-pro': {
      descKey: 'companies.metafitpro.description',
      bgClass: 'bg-gradient-to-br from-blue-50 to-indigo-50',
    },
  };

  const companies: Array<
    {
      key: string;
      name: string;
      descKey?: string;
      bgClass: string;
      hasApps: boolean;
    } & (
      | { kind: 'static'; logo: string }
      | { kind: 'app'; iconName: string }
    )
  > = [
    {
      kind: 'static',
      key: 'empregaja',
      logo: empregajaLogo,
      name: 'EmpregaJá',
      descKey: 'companies.empregaja.description',
      bgClass: 'bg-gradient-to-br from-amber-50 to-orange-50',
      hasApps: true,
    },
    ...apps.map((app) => {
      const meta = appMeta[app.icon_name] ?? { bgClass: 'bg-card' };
      return {
        kind: 'app' as const,
        key: app.id,
        iconName: app.icon_name,
        name: app.name,
        descKey: meta.descKey,
        bgClass: meta.bgClass,
        hasApps: true,
      };
    }),
  ];

  const availableText = language === 'pt' ? 'Disponível em' : 'Available on';

  return (
    <section id="companies" className="py-20 lg:py-32 bg-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            {t('companies.title')}
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
            {t('companies.subtitle')}
          </h2>
        </div>

        {/* Companies Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {companies.map((company) => (
            <div
              key={company.key}
              className={`group relative p-6 rounded-2xl ${company.bgClass} border border-border/50 hover:shadow-card transition-all duration-300`}
            >
              {/* Logo */}
              <div className="flex justify-center mb-4">
                <div className="w-24 h-24 flex items-center justify-center bg-card rounded-xl shadow-sm p-3 group-hover:scale-105 transition-transform duration-300">
                  {company.kind === 'static' ? (
                    <img
                      src={company.logo}
                      alt={company.name}
                      className="max-w-full max-h-full object-contain"
                    />
                  ) : (
                    <AppIcon iconName={company.iconName} size="lg" />
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="text-center">
                <h3 className="font-heading text-lg font-bold text-foreground mb-2">
                  {company.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {company.descKey ? t(company.descKey) : language === 'pt' ? 'Aplicativo' : 'App'}
                </p>

                {/* App Store Badges */}
                {company.hasApps && (
                  <div className="space-y-2">
                    <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                      {availableText}
                    </p>
                    <div className="flex items-center justify-center gap-2">
                      {/* Google Play Badge */}
                      <a
                        href="#"
                        className="flex items-center gap-1.5 bg-foreground text-background px-3 py-1.5 rounded-lg hover:bg-foreground/90 transition-colors"
                      >
                        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                          <path d="M3.609 1.814L13.792 12 3.61 22.186a1.004 1.004 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
                        </svg>
                        <span className="text-xs font-semibold">Play Store</span>
                      </a>

                      {/* App Store Badge */}
                      <a
                        href="#"
                        className="flex items-center gap-1.5 bg-foreground text-background px-3 py-1.5 rounded-lg hover:bg-foreground/90 transition-colors"
                      >
                        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                        </svg>
                        <span className="text-xs font-semibold">App Store</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Companies;
