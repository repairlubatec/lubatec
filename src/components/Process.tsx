import { useLanguage } from '@/contexts/LanguageContext';
import { Search, PenTool, Code2, Rocket } from 'lucide-react';

const Process = () => {
  const { t } = useLanguage();

  const steps = [
    { icon: Search, titleKey: 'process.step1.title', descKey: 'process.step1.description' },
    { icon: PenTool, titleKey: 'process.step2.title', descKey: 'process.step2.description' },
    { icon: Code2, titleKey: 'process.step3.title', descKey: 'process.step3.description' },
    { icon: Rocket, titleKey: 'process.step4.title', descKey: 'process.step4.description' },
  ];

  return (
    <section id="process" className="py-20 lg:py-32 gradient-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />
      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">
            {t('process.title')}
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
            {t('process.subtitle')}
          </h2>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-px bg-gradient-to-r from-primary/50 via-violet-500/50 to-primary/50" />

          {steps.map((step, index) => (
            <div key={step.titleKey} className="relative text-center">
              {/* Number + Icon */}
              <div className="relative z-10 mx-auto w-24 h-24 mb-6">
                <div className="w-24 h-24 rounded-2xl bg-card border border-border/70 flex items-center justify-center shadow-card group-hover:border-primary/40 transition-colors">
                  <step.icon className="text-primary" size={30} />
                </div>
                <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full gradient-primary text-primary-foreground text-sm font-bold flex items-center justify-center shadow-soft">
                  {index + 1}
                </span>
              </div>

              <h3 className="font-heading text-lg font-bold text-foreground mb-3">
                {t(step.titleKey)}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">
                {t(step.descKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
