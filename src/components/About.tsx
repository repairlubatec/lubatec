import { useLanguage } from '@/contexts/LanguageContext';
import { Target, Eye, Heart } from 'lucide-react';

const About = () => {
  const { t } = useLanguage();

  const values = [
    { icon: Target, titleKey: 'about.mission.title', textKey: 'about.mission.text' },
    { icon: Eye, titleKey: 'about.vision.title', textKey: 'about.vision.text' },
    { icon: Heart, titleKey: 'about.values.title', textKey: 'about.values.text' },
  ];

  return (
    <section id="about" className="py-20 lg:py-32 bg-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            {t('about.title')}
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
            {t('about.subtitle')}
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            {t('about.description')}
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {values.map((item, index) => (
            <div
              key={item.titleKey}
              className="group relative p-8 rounded-2xl bg-background border border-border hover:border-primary/30 transition-all duration-300 hover-lift"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-6 shadow-soft group-hover:shadow-glow transition-shadow duration-300">
                <item.icon className="text-primary-foreground" size={24} />
              </div>

              {/* Content */}
              <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                {t(item.titleKey)}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {t(item.textKey)}
              </p>

              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-2xl">
                <div className="absolute -top-10 -right-10 w-20 h-20 bg-primary/5 rounded-full group-hover:bg-primary/10 transition-colors duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
