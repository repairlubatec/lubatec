import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import lubatecLogo from '@/assets/lubatec-logo.png';

const Header = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { key: 'nav.services', href: '#services' },
    { key: 'nav.process', href: '#process' },
    { key: 'nav.pricing', href: '#pricing' },
    { key: 'nav.apps', href: '#apps' },
    { key: 'nav.about', href: '#about' },
    { key: 'nav.contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/80 backdrop-blur-xl border-b border-border/60 shadow-card'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center py-2 shrink-0">
            <img
              src={lubatecLogo}
              alt="Lubatec — Digital & Business Solutions"
              className="h-14 w-auto object-contain"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 relative after:absolute after:left-0 after:-bottom-1.5 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
              >
                {t(link.key)}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <div className="flex items-center bg-secondary/80 rounded-full p-1 border border-border/60">
              <button
                onClick={() => setLanguage('pt')}
                aria-label="Português"
                className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 ${
                  language === 'pt'
                    ? 'bg-primary text-primary-foreground shadow-soft'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                PT
              </button>
              <button
                onClick={() => setLanguage('en')}
                aria-label="English"
                className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 ${
                  language === 'en'
                    ? 'bg-primary text-primary-foreground shadow-soft'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                EN
              </button>
            </div>

            {/* CTA */}
            <a href="#pricing" className="hidden sm:inline-flex">
              <Button size="sm" className="gradient-primary shadow-soft hover:shadow-glow transition-all duration-300 group">
                {t('hero.cta.quote')}
                <ArrowRight size={15} className="ml-1.5 group-hover:translate-x-0.5 transition-transform" />
              </Button>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menu"
              className="lg:hidden p-2 text-foreground"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-border animate-fade-in bg-background/95 backdrop-blur-xl rounded-b-2xl">
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block py-3 text-base font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                {t(link.key)}
              </a>
            ))}
            <a href="#pricing" onClick={() => setIsMenuOpen(false)} className="block mt-3">
              <Button className="w-full gradient-primary">
                {t('hero.cta.quote')}
                <ArrowRight size={16} className="ml-2" />
              </Button>
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
