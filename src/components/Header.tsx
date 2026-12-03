import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Brand from '@/components/Brand';

const Header = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const navLinks = [
    { key: 'nav.services', href: '#services' },
    { key: 'nav.apps', href: '#apps' },
    { key: 'nav.process', href: '#process' },
    { key: 'nav.pricing', href: '#pricing' },
    { key: 'nav.about', href: '#about' },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled || isMenuOpen
          ? 'border-[#e4e7ec] bg-[#f7f7f3]/95 shadow-[0_8px_30px_rgba(16,24,40,0.04)] backdrop-blur-xl'
          : 'border-transparent bg-[#f7f7f3]/80 backdrop-blur-md'
      }`}
    >
      <div className="site-container">
        <div className="flex h-[76px] items-center justify-between">
          <a href="#home" aria-label={language === 'pt' ? 'LubaTech — Início' : 'LubaTech — Home'} onClick={() => setIsMenuOpen(false)}>
            <Brand />
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label={language === 'pt' ? 'Navegação principal' : 'Main navigation'}>
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                className="text-[0.82rem] font-medium text-[#475467] transition-colors hover:text-[#101828]"
              >
                {t(link.key)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-5">
            <div className="flex items-center gap-1 text-[0.7rem] font-semibold" aria-label={language === 'pt' ? 'Idioma' : 'Language'}>
              {(['pt', 'en'] as const).map((item, index) => (
                <span key={item} className="flex items-center gap-1">
                  {index > 0 && <span className="text-[#d0d5dd]">/</span>}
                  <button
                    type="button"
                    onClick={() => setLanguage(item)}
                    aria-pressed={language === item}
                    className={`px-1.5 py-2 uppercase transition-colors ${
                      language === item ? 'text-[#101828]' : 'text-[#667085] hover:text-[#475467]'
                    }`}
                  >
                    {item}
                  </button>
                </span>
              ))}
            </div>

            <a
              href="#contact"
              className="hidden h-11 items-center gap-2 rounded-lg bg-[#101828] px-5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#2563eb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] focus-visible:ring-offset-2 sm:inline-flex"
            >
              {t('nav.cta')}
              <ArrowUpRight size={16} />
            </a>

            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-label={language === 'pt' ? (isMenuOpen ? 'Fechar menu' : 'Abrir menu') : (isMenuOpen ? 'Close menu' : 'Open menu')}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              className="flex h-10 w-10 items-center justify-center rounded-lg text-[#101828] transition-colors hover:bg-black/5 lg:hidden"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label={language === 'pt' ? 'Navegação móvel' : 'Mobile navigation'}
            className="animate-fade-in max-h-[calc(100dvh-76px)] overflow-y-auto overscroll-contain border-t border-[#e4e7ec] py-5 lg:hidden"
          >
            {navLinks.map((link, index) => (
              <a
                key={link.key}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-between border-b border-[#e4e7ec] py-4 font-heading text-xl font-semibold text-[#101828]"
              >
                {t(link.key)}
                <span className="font-mono text-xs font-normal text-[#667085]">0{index + 1}</span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="mt-5 flex h-12 items-center justify-center gap-2 rounded-lg bg-[#2563eb] text-sm font-semibold text-white"
            >
              {t('nav.cta')}
              <ArrowUpRight size={17} />
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
