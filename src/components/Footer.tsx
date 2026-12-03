import { useLanguage } from '@/contexts/LanguageContext';
import { Facebook, Instagram, Linkedin, MapPin, Mail, Phone, ArrowUpRight } from 'lucide-react';
import lubatecLogo from '@/assets/lubatec-logo.png';

const Footer = () => {
  const { language, setLanguage, t } = useLanguage();

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  const serviceLinks = [
    { key: 'services.websites.title', href: '#services' },
    { key: 'services.automation.title', href: '#services' },
    { key: 'services.apps.title', href: '#services' },
    { key: 'services.payments.title', href: '#services' },
  ];

  const companyLinks = [
    { key: 'nav.about', href: '#about' },
    { key: 'nav.process', href: '#process' },
    { key: 'nav.pricing', href: '#pricing' },
    { key: 'nav.apps', href: '#apps' },
    { key: 'nav.contact', href: '#contact' },
  ];

  return (
    <footer className="bg-[#080b14] border-t border-border/60 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <img
              src={lubatecLogo}
              alt="Lubatec — Digital & Business Solutions"
              className="h-20 mb-6 brightness-0 invert object-contain opacity-90"
            />
            <p className="text-muted-foreground mb-6 max-w-md leading-relaxed text-sm">
              {t('footer.description')}
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-secondary/80 border border-border/60 flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
                >
                  <social.icon size={17} />
                </a>
              ))}
            </div>

            {/* Payment badges */}
            <div className="mt-8">
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
                {t('footer.payments')}
              </p>
              <div className="flex flex-wrap gap-2">
                {['Visa', 'Mastercard', 'Amex', 'PayPal', 'Apple Pay', 'USD'].map((p) => (
                  <span
                    key={p}
                    className="px-3 py-1.5 rounded-lg bg-secondary/60 border border-border/60 text-xs font-semibold text-muted-foreground"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-5 text-foreground">{t('footer.services')}</h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-5 text-foreground">{t('footer.company')}</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>

            <h4 className="font-heading font-bold text-lg mt-8 mb-4 text-foreground">{t('nav.contact')}</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5 text-muted-foreground">
                <MapPin size={15} className="shrink-0 mt-0.5 text-primary" />
                <span>Lubango – Retunda dos Laureanos, Angola</span>
              </li>
              <li>
                <a
                  href="mailto:repairlubatec@gmail.com"
                  className="flex items-center gap-2.5 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail size={15} className="text-primary" />
                  <span>repairlubatec@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+244921346544"
                  className="flex items-center gap-2.5 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Phone size={15} className="text-primary" />
                  <span>+244 921 346 544</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border/60 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground/70 text-sm">
            © {new Date().getFullYear()} Lubatec – {t('footer.rights')} · {t('footer.madeIn')}
          </p>

          <div className="flex items-center gap-3">
            <a
              href="https://apps.apple.com/developer/fausto-raimundo-tutuvala-da-silva/id1860852923"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {t('apps.store')}
              <ArrowUpRight size={14} />
            </a>

            <span className="text-muted-foreground/30">|</span>

            {/* Language Toggle */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setLanguage('pt')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 ${
                  language === 'pt'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Português
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 ${
                  language === 'en'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                English
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
