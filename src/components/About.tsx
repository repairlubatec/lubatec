import { ArrowUpRight, Clock3, Languages, MapPin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const About = () => {
  const { t } = useLanguage();

  const values = [
    { titleKey: 'about.mission.title', textKey: 'about.mission.text' },
    { titleKey: 'about.vision.title', textKey: 'about.vision.text' },
    { titleKey: 'about.values.title', textKey: 'about.values.text' },
  ];

  const facts = [
    { icon: MapPin, value: 'Lubango, Angola', labelKey: 'about.fact.location' },
    { icon: Languages, value: 'Português / English', labelKey: 'about.fact.language' },
    { icon: Clock3, value: '24h', labelKey: 'about.fact.response' },
  ];

  return (
    <section id="about" className="border-t border-[#e4e7ec] bg-[#f7f7f3] py-24 text-[#101828] lg:py-32">
      <div className="site-container">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="section-kicker text-[#2563eb]">
              <span className="text-[#667085]">05</span>
              {t('about.title')}
            </p>
            <h2 className="section-title mt-5">{t('about.subtitle')}</h2>
            <p className="mt-7 max-w-xl text-base leading-7 text-[#667085]">{t('about.description')}</p>
            <a href="#contact" className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#2563eb]">
              {t('about.cta')}
              <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="border-t border-[#cfd4dc]">
            {values.map((item, index) => (
              <article key={item.titleKey} className="grid gap-3 border-b border-[#cfd4dc] py-7 sm:grid-cols-[44px_140px_1fr] sm:gap-5 sm:py-8">
                <span className="font-mono text-xs text-[#667085]">0{index + 1}</span>
                <h3 className="font-heading text-lg font-semibold tracking-[-0.025em]">{t(item.titleKey)}</h3>
                <p className="text-sm leading-6 text-[#667085]">{t(item.textKey)}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-16 grid overflow-hidden rounded-2xl bg-[#155eef] text-white sm:grid-cols-3">
          {facts.map((fact, index) => (
            <div key={fact.labelKey} className={`p-7 sm:p-8 ${index > 0 ? 'border-t border-white/15 sm:border-l sm:border-t-0' : ''}`}>
              <fact.icon size={20} className="text-white/65" strokeWidth={1.8} />
              <p className="mt-6 font-heading text-lg font-semibold tracking-[-0.025em]">{fact.value}</p>
              <p className="mt-1.5 text-xs text-white/90">{t(fact.labelKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
