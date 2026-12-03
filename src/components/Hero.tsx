import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { ArrowRight, BadgeCheck, Globe } from 'lucide-react';

const Hero = () => {
  const { t } = useLanguage();

  const stats = [
    { value: '50+', labelKey: 'hero.stat.1' },
    { value: '8+', labelKey: 'hero.stat.2' },
    { value: '100%', labelKey: 'hero.stat.3' },
    { value: '3+', labelKey: 'hero.stat.4' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center gradient-hero bg-grid pt-28 pb-20 overflow-hidden">
      {/* Glow orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-violet-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-card/70 backdrop-blur border border-border/70 text-foreground px-4 py-2 rounded-full text-sm font-medium mb-8 animate-fade-up">
            <Globe size={15} className="text-primary" />
            <span>{t('hero.badge')}</span>
          </div>

          {/* Main Title */}
          <h1
            className="font-heading text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight text-foreground mb-6 animate-fade-up leading-[1.08]"
            style={{ animationDelay: '0.1s' }}
          >
            {t('hero.title.1')}{' '}
            <span className="text-gradient">{t('hero.title.2')}</span>
            <br />
            {t('hero.title.3')}
          </h1>

          {/* Subtitle */}
          <p
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 animate-fade-up leading-relaxed"
            style={{ animationDelay: '0.2s' }}
          >
            {t('hero.subtitle')}
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up"
            style={{ animationDelay: '0.3s' }}
          >
            <a href="#contact">
              <Button size="lg" className="gradient-primary shadow-soft hover:shadow-glow transition-all duration-300 text-base px-8 h-14 group">
                {t('hero.cta.quote')}
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </Button>
            </a>
            <a href="#pricing">
              <Button size="lg" variant="outline" className="text-base px-8 h-14 border-border/70 hover:border-primary/50 bg-card/50 backdrop-blur">
                {t('hero.cta.pricing')}
              </Button>
            </a>
          </div>

          {/* Trust line */}
          <p
            className="flex items-center justify-center gap-2 text-sm text-muted-foreground mt-6 animate-fade-up"
            style={{ animationDelay: '0.35s' }}
          >
            <BadgeCheck size={16} className="text-primary" />
            {t('hero.trust')}
          </p>

          {/* Stats */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-16 pt-16 border-t border-border/50 animate-fade-up"
            style={{ animationDelay: '0.4s' }}
          >
            {stats.map((stat) => (
              <div key={stat.labelKey}>
                <p className="text-3xl md:text-4xl font-bold text-gradient font-heading">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{t(stat.labelKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
