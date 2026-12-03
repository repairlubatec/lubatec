import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Code2,
  Globe2,
  LayoutDashboard,
  Smartphone,
  Workflow,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Hero = () => {
  const { t } = useLanguage();

  const stats = [
    { value: '50+', labelKey: 'hero.stat.1' },
    { value: '8+', labelKey: 'hero.stat.2' },
    { value: '100%', labelKey: 'hero.stat.3' },
    { value: '3+', labelKey: 'hero.stat.4' },
  ];

  return (
    <section id="home" className="overflow-hidden bg-[#f7f7f3] pb-16 pt-32 text-[#101828] sm:pt-36 lg:pb-20 lg:pt-40">
      <div className="site-container">
        <div className="grid items-center gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 xl:gap-20">
          <div className="relative z-10">
            <div className="mb-7 flex items-center gap-3 animate-fade-up">
              <span className="h-2 w-2 rounded-full bg-[#2563eb]" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#475467]">
                {t('hero.badge')}
              </span>
            </div>

            <h1 className="max-w-[760px] font-heading text-[3.25rem] font-semibold leading-[0.99] tracking-[-0.058em] animate-fade-up sm:text-[4rem] lg:text-[4rem] xl:text-[4.75rem]">
              <span className="block">{t('hero.title.1')}</span>
              <span className="block">{t('hero.title.2')}</span>
              <span className="block text-[#2563eb]">{t('hero.title.3')}</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-7 text-[#475467] animate-fade-up sm:text-lg sm:leading-8">
              {t('hero.subtitle')}
            </p>

            <div className="mt-9 flex flex-col items-start gap-5 animate-fade-up sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="group inline-flex h-[3.25rem] items-center justify-center gap-3 rounded-lg bg-[#101828] px-6 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#2563eb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] focus-visible:ring-offset-2"
              >
                {t('hero.cta.quote')}
                <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#apps"
                className="group inline-flex items-center gap-2 border-b border-[#101828]/30 pb-1 text-sm font-semibold text-[#101828] transition-colors hover:border-[#2563eb] hover:text-[#2563eb]"
              >
                {t('hero.cta.work')}
                <ArrowDownRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </div>

            <p className="mt-7 flex items-center gap-2 text-xs leading-5 text-[#667085] animate-fade-up">
              <Check size={15} className="shrink-0 text-[#2563eb]" strokeWidth={2.5} />
              {t('hero.trust')}
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[570px] pb-8 lg:mx-0 lg:ml-auto">
            <div className="blueprint-grid relative overflow-hidden rounded-[26px] bg-[#155eef] px-4 pb-16 pt-6 shadow-[0_30px_80px_rgba(21,94,239,0.18)] sm:px-7 sm:pt-8">
              <div className="relative flex items-center justify-between text-[0.6rem] font-semibold uppercase tracking-[0.17em] text-white/90">
                <span>{t('hero.visual.studio')}</span>
                <span className="hidden sm:inline">{t('hero.visual.disciplines')}</span>
              </div>

              <div className="relative mt-7 overflow-hidden rounded-[17px] bg-white shadow-[0_24px_60px_rgba(16,24,40,0.22)]">
                <div className="flex h-10 items-center justify-between border-b border-[#eaecf0] bg-[#f9fafb] px-4">
                  <div className="flex gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-[#d0d5dd]" />
                    <span className="h-2 w-2 rounded-full bg-[#d0d5dd]" />
                    <span className="h-2 w-2 rounded-full bg-[#d0d5dd]" />
                  </div>
                  <span className="rounded-md border border-[#eaecf0] bg-white px-3 py-1 text-[0.55rem] text-[#667085]">
                    studio.lubatech
                  </span>
                  <span className="w-9" />
                </div>

                <div className="grid grid-cols-[42px_1fr] sm:grid-cols-[50px_1fr]">
                  <div className="flex flex-col items-center gap-6 bg-[#101828] py-5 text-white/60">
                    <span className="mb-1 flex h-6 w-6 items-center justify-center rounded-md bg-[#2563eb] font-heading text-[0.65rem] font-bold text-white">L</span>
                    <LayoutDashboard size={16} className="text-white" />
                    <Globe2 size={16} />
                    <Smartphone size={16} />
                    <Code2 size={16} />
                  </div>

                  <div className="p-4 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-[#667085]">
                          {t('hero.visual.eyebrow')}
                        </p>
                        <h2 className="mt-2 font-heading text-xl font-semibold tracking-[-0.035em] text-[#101828] sm:text-2xl">
                          {t('hero.visual.title')}
                        </h2>
                      </div>
                      <span className="mt-1 flex items-center gap-1.5 rounded-full bg-[#ecfdf3] px-2.5 py-1 text-[0.52rem] font-semibold uppercase tracking-wide text-[#027a48]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#12b76a]" />
                        {t('hero.visual.live')}
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
                      {[
                        { icon: Globe2, labelKey: 'hero.visual.web' },
                        { icon: Smartphone, labelKey: 'hero.visual.mobile' },
                        { icon: Workflow, labelKey: 'hero.visual.automation' },
                      ].map((item) => (
                        <div key={item.labelKey} className="rounded-lg border border-[#eaecf0] bg-[#f9fafb] p-2.5 sm:p-3">
                          <item.icon size={16} className="text-[#2563eb]" />
                          <p className="mt-3 text-[0.58rem] font-semibold text-[#344054] sm:text-[0.68rem]">{t(item.labelKey)}</p>
                          <p className="mt-1 text-[0.48rem] text-[#667085] sm:text-[0.55rem]">{t('hero.visual.designBuild')}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 rounded-xl bg-[#f2f4f7] p-3 sm:p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[0.55rem] font-semibold uppercase tracking-[0.13em] text-[#667085]">{t('hero.visual.process')}</span>
                        <span className="font-mono text-[0.55rem] text-[#667085]">01—04</span>
                      </div>
                      <svg viewBox="0 0 360 84" className="mt-2 h-[74px] w-full" preserveAspectRatio="none" aria-hidden="true">
                        <path d="M0 68 C38 67 44 52 82 54 S133 62 166 40 S219 46 250 27 S307 29 360 8 L360 84 L0 84 Z" fill="#dbe7ff" />
                        <path d="M0 68 C38 67 44 52 82 54 S133 62 166 40 S219 46 250 27 S307 29 360 8" fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
                        <circle cx="360" cy="8" r="4" fill="#2563eb" />
                      </svg>
                      <div className="flex justify-between text-[0.45rem] font-medium uppercase tracking-wide text-[#667085] sm:text-[0.52rem]">
                        <span>{t('hero.visual.discover')}</span>
                        <span>{t('hero.visual.design')}</span>
                        <span>{t('hero.visual.build')}</span>
                        <span>{t('hero.visual.launch')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-0 left-3 flex items-center gap-3 rounded-xl border border-[#e4e7ec] bg-white px-4 py-3 shadow-[0_16px_40px_rgba(16,24,40,0.12)] sm:-left-5 sm:px-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eff4ff] text-[#2563eb]">
                <Check size={17} strokeWidth={2.5} />
              </span>
              <div>
                <p className="font-heading text-sm font-semibold text-[#101828]">{t('hero.visual.proof')}</p>
                <p className="mt-0.5 text-[0.65rem] text-[#667085]">{t('hero.visual.caption')}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 border-y border-[#dfe3e8] lg:mt-20 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.labelKey}
              className={`py-7 lg:py-8 ${index % 2 === 1 ? 'border-l border-[#dfe3e8] pl-6' : ''} ${
                index > 1 ? 'border-t border-[#dfe3e8] lg:border-t-0' : ''
              } ${index === 2 ? 'lg:border-l lg:pl-8' : ''} ${index === 3 ? 'lg:pl-8' : ''} ${index === 0 ? 'lg:pr-8' : ''}`}
            >
              <p className="font-heading text-3xl font-semibold tracking-[-0.04em] text-[#101828] sm:text-4xl">{stat.value}</p>
              <p className="mt-2 text-[0.68rem] font-medium uppercase tracking-[0.12em] text-[#667085] sm:text-xs">{t(stat.labelKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
