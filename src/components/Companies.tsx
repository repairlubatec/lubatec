import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { appsData } from '@/data/appSalesData';
import { useLanguage } from '@/contexts/LanguageContext';

const Companies = () => {
  const { t, language } = useLanguage();

  return (
    <section id="apps" className="bg-[#101828] py-24 text-white lg:py-32">
      <div className="site-container">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end">
          <div>
            <p className="section-kicker text-[#84adff]">
              <span className="text-white/60">02</span>
              {t('apps.title')}
            </p>
            <h2 className="section-title mt-5 max-w-2xl text-white">{t('apps.subtitle')}</h2>
          </div>
          <p className="max-w-lg text-base leading-7 text-white/60 lg:justify-self-end">
            {t('apps.description')}
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {appsData.map((app, index) => (
            <Link
              key={app.slug}
              to={`/apps/${app.slug}`}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84adff]"
            >
              <div className="relative flex h-64 items-center justify-center overflow-hidden bg-[#f2f4f7] px-8">
                <span className="absolute left-5 top-4 font-mono text-[0.6rem] font-medium tracking-wider text-[#667085]">
                  {String(index + 1).padStart(2, '0')} / {String(appsData.length).padStart(2, '0')}
                </span>
                <img
                  src={app.screenshot}
                  alt={`${app.name} — ${app.tagline[language]}`}
                  loading="lazy"
                  className="h-52 w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-10 min-w-10 items-center justify-start">
                    <img src={app.logo} alt="" className="max-h-9 max-w-28 object-contain object-left" loading="lazy" />
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/60 transition-all group-hover:border-[#84adff] group-hover:bg-[#2563eb] group-hover:text-white">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-xl font-semibold tracking-[-0.03em] text-white">{app.name}</h3>
                <p className="mt-2 min-h-10 text-sm leading-6 text-white/60">{app.tagline[language]}</p>
                <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-white/60">
                  <span>{app.appStoreUrl !== '#' ? 'iOS' : (app.webAppUrl ? (language === 'pt' ? 'Web' : 'Web') : t('apps.comingSoon'))}</span>
                  <span className="h-1 w-1 rounded-full bg-white/25" />
                  <span>{language === 'pt' ? 'Produto digital' : 'Digital product'}</span>
                  {app.paidPrice && <span className="ml-auto normal-case tracking-normal text-white/65">{app.paidPrice}</span>}
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="max-w-lg text-sm leading-6 text-white/60">{t('apps.storeNote')}</p>
          <a
            href="https://apps.apple.com/developer/fausto-raimundo-tutuvala-da-silva/id1860852923"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-[#101828]"
          >
            {t('apps.store')}
            <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Companies;
