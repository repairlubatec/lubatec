import { useLanguage } from '@/contexts/LanguageContext';
import { Facebook, Instagram, Linkedin, Twitter, MapPin, Mail, Phone } from 'lucide-react';
import lubatecLogo from '@/assets/lubatec-logo.png';

const Footer = () => {
  const { language, setLanguage, t } = useLanguage();

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
  ];

  const quickLinks = [
    { key: 'nav.home', href: '#home' },
    { key: 'nav.about', href: '#about' },
    { key: 'nav.services', href: '#services' },
    { key: 'nav.companies', href: '#companies' },
    { key: 'nav.contact', href: '#contact' },
  ];

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <img src={lubatecLogo} alt="Lubatec - Soluções Empresariais e Digitais" className="h-24 mb-6 brightness-0 invert object-contain" />
            <p className="text-background/70 mb-6 max-w-md leading-relaxed">
              {t('footer.description')}
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors duration-300"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6">Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-primary transition-colors duration-200"
                  >
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6">{t('nav.contact')}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-background/70">
                <MapPin size={18} className="shrink-0 mt-0.5" />
                <span>Lubango – Retunda dos Laureanos, Angola</span>
              </li>
              <li>
                <a
                  href="mailto:repairlubatec@gmail.com"
                  className="flex items-center gap-3 text-background/70 hover:text-primary transition-colors"
                >
                  <Mail size={18} />
                  <span>repairlubatec@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+244921346544"
                  className="flex items-center gap-3 text-background/70 hover:text-primary transition-colors"
                >
                  <Phone size={18} />
                  <span>+244 921 346 544</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/50 text-sm">
            © {new Date().getFullYear()} Lubatec – {t('footer.rights')}
          </p>

          {/* Language Toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLanguage('pt')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 ${
                language === 'pt'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-background/70 hover:text-background'
              }`}
            >
              Português
            </button>
            <span className="text-background/30">|</span>
            <button
              onClick={() => setLanguage('en')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 ${
                language === 'en'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-background/70 hover:text-background'
              }`}
            >
              English
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
