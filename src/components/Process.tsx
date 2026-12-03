import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Process = () => {
  const { t } = useLanguage();

  const steps = [
    { titleKey: 'process.step1.title', descKey: 'process.step1.description' },
    { titleKey: 'process.step2.title', descKey: 'process.step2.description' },
    { titleKey: 'process.step3.title', descKey: 'process.step3.description' },
    { titleKey: 'process.step4.title', descKey: 'process.step4.description' },
  ];

  return (
    <section id="process" className="bg-[#f2f4f7] py-24 text-[#101828] lg:py-32">
      <div className="site-container">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end">
          <div>
            <p className="section-kicker text-[#2563eb]">
              <span className="text-[#667085]">03</span>
              {t('process.title')}
            </p>
            <h2 className="section-title mt-5 max-w-2xl">{t('process.subtitle')}</h2>
          </div>
          <p className="max-w-lg text-base leading-7 text-[#667085] lg:justify-self-end">
            {t('process.description')}
          </p>
        </div>

        <div className="mt-14 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {steps.map((step, index) => (
            <article key={step.titleKey} className="group border-t-2 border-[#101828] pt-6">
              <div className="flex items-center justify-between">
                <span className="font-heading text-4xl font-medium tracking-[-0.06em] text-[#2563eb]">0{index + 1}</span>
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#667085]">{t('process.step')}</span>
              </div>
              <h3 className="mt-8 font-heading text-xl font-semibold tracking-[-0.03em]">{t(step.titleKey)}</h3>
              <p className="mt-3 text-sm leading-6 text-[#667085]">{t(step.descKey)}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-5 rounded-2xl bg-white px-6 py-6 sm:flex-row sm:items-center sm:px-8">
          <p className="font-heading text-lg font-semibold tracking-[-0.025em] text-[#101828]">{t('process.cta')}</p>
          <a href="#contact" className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#2563eb]">
            {t('nav.cta')}
            <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Process;
