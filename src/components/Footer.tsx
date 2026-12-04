import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Brand from '@/components/Brand';

const Footer = () => {
  const { language, setLanguage, t } = useLanguage();

  const serviceLinks = [
    'services.websiteInstitucional.title',
    'services.appAndroidIos.title',
    'services.desktop.title',
    'services.automation.title',
    'services.lojaVirtual.title',
  ];

  const companyLinks = [
    { key: 'nav.apps', href: '#apps' },
    { key: 'nav.process', href: '#process' },
    { key: 'nav.pricing', href: '#pricing' },
    { key: 'nav.about', href: '#about' },
    { key: 'nav.contact', href: '#contact' },
  ];

  return (
    <footer className="border-t border-white/10 bg-[#101828] pb-8 pt-16 text-white">
      <div className="site-container">
        <div className="grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.7fr_1fr] lg:gap-10">
          <div>
            <a href="#home" aria-label={language === 'pt' ? 'LubaTech — Início' : 'LubaTech — Home'}><Brand inverse /></a>
            <p className="mt-6 max-w-sm text-sm leading-6 text-white/60">{t('footer.description')}</p>
            <div className="mt-7 flex gap-3">
              <a
                href="mailto:repairlubatec@gmail.com"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white/60 transition-colors hover:border-[#84adff] hover:text-white"
              >
                <Mail size={17} />
              </a>
              <a
                href="https://wa.me/244921346544"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white/60 transition-colors hover:border-[#84adff] hover:text-white"
              >
                <MessageCircle size={17} />
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">{t('footer.services')}</h2>
            <ul className="mt-5 space-y-3.5">
              {serviceLinks.map((key) => (
                <li key={key}><a href="#services" className="text-sm text-white/60 transition-colors hover:text-white">{t(key)}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">{t('footer.company')}</h2>
            <ul className="mt-5 space-y-3.5">
              {companyLinks.map((link) => (
                <li key={link.key}><a href={link.href} className="text-sm text-white/60 transition-colors hover:text-white">{t(link.key)}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">{t('footer.start')}</h2>
            <a href="#contact" className="group mt-5 inline-flex items-center gap-2 font-heading text-xl font-semibold tracking-[-0.03em] text-white">
              {t('nav.cta')}
              <ArrowUpRight size={19} className="text-[#84adff] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <div className="mt-5 flex flex-col items-start gap-1 text-sm leading-6 text-white/60">
              <a href="mailto:repairlubatec@gmail.com" className="transition-colors hover:text-white">repairlubatec@gmail.com</a>
              <a href="tel:+244921346544" className="transition-colors hover:text-white">+244 921 346 544</a>
            </div>
            <p className="mt-4 text-xs leading-5 text-white/60">Lubango, Angola<br />{t('footer.global')}</p>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-white/10 pt-7 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} LubaTech. {t('footer.rights')}.</p>
          <p>{t('footer.madeIn')}</p>
          <div className="flex items-center gap-2" aria-label={language === 'pt' ? 'Idioma' : 'Language'}>
            {(['pt', 'en'] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setLanguage(item)}
                aria-pressed={language === item}
                className={`rounded-md px-3 py-1.5 font-semibold uppercase transition-colors ${
                  language === item ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
