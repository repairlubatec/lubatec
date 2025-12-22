import { useLanguage } from '@/contexts/LanguageContext';
import empregajaLogo from '@/assets/empregaja-logo.png';
import metafitLogo from '@/assets/metafit-logo.png';

const Companies = () => {
  const { t } = useLanguage();

  const companies = [
    {
      logo: empregajaLogo,
      name: 'EmpregaJá',
      descKey: 'companies.empregaja.description',
      bgClass: 'bg-gradient-to-br from-amber-50 to-orange-50',
    },
    {
      logo: metafitLogo,
      name: 'Metafit Nutri',
      descKey: 'companies.metafit.description',
      bgClass: 'bg-gradient-to-br from-sky-50 to-cyan-50',
    },
  ];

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
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {companies.map((company) => (
            <div
              key={company.name}
              className={`group relative p-8 rounded-3xl ${company.bgClass} border border-border/50 hover:shadow-card transition-all duration-300`}
            >
              {/* Logo */}
              <div className="flex justify-center mb-6">
                <div className="w-32 h-32 flex items-center justify-center bg-card rounded-2xl shadow-sm p-4 group-hover:scale-105 transition-transform duration-300">
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="text-center">
                <h3 className="font-heading text-2xl font-bold text-foreground mb-3">
                  {company.name}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {t(company.descKey)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Companies;
