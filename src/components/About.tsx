import { useLanguage } from '@/contexts/LanguageContext';
import { Target, Eye, Heart, Globe2, Zap, ShieldCheck } from 'lucide-react';

const About = () => {
  const { t } = useLanguage();

  const values = [
    { icon: Target, titleKey: 'about.mission.title', textKey: 'about.mission.text' },
    { icon: Eye, titleKey: 'about.vision.title', textKey: 'about.vision.text' },
    { icon: Heart, titleKey: 'about.values.title', textKey: 'about.values.text' },
  ];

  const highlights = [
    { icon: Globe2, label: 'PT & EN', desc: 'Português / English' },
    { icon: Zap, label: 'USD', desc: 'Pagamento em Dólar' },
    { icon: ShieldCheck, label: '24h', desc: 'Tempo de resposta' },
  ];

  return (
    <section id="about" className="py-20 lg:py-32 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">
            {t('about.title')}
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
            {t('about.subtitle')}
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            {t('about.description')}
          </p>
        </div>

        {/* Highlights strip */}
        <div className="flex flex-wrap justify-center gap-4 mb-16 max-w-2xl mx-auto">
          {highlights.map((h) => (
            <div
              key={h.label}
              className="flex items-center gap-3 bg-card border border-border/70 rounded-xl px-5 py-3"
            >
              <h.icon className="text-primary" size={20} />
              <div className="text-left">
                <p className="font-heading font-bold text-foreground leading-none">{h.label}</p>
                <p className="text-xs text-muted-foreground mt-1">{h.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {values.map((item) => (
            <div
              key={item.titleKey}
              className="group relative p-8 rounded-2xl bg-card border border-border/70 hover:border-primary/40 transition-all duration-300 hover-lift"
            >
              <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-6 shadow-soft group-hover:shadow-glow transition-shadow duration-300">
                <item.icon className="text-primary-foreground" size={24} />
              </div>

              <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                {t(item.titleKey)}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {t(item.textKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
