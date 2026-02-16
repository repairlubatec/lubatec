import { AppSalesData } from '@/data/appSalesData';
import { Star } from 'lucide-react';

interface Props {
  app: AppSalesData;
  language: 'pt' | 'en';
}

const AppLandingTestimonials = ({ app, language }: Props) => {
  return (
    <section className="py-20 lg:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            {language === 'pt' ? 'O que dizem os utilizadores' : 'What users say'}
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {app.testimonials.map((t, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-card transition-all duration-300"
            >
              <div className="flex gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className={`h-4 w-4 ${j < t.rating ? 'fill-amber-400 text-amber-400' : 'text-border'}`}
                  />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4 italic">
                "{t.text[language]}"
              </p>
              <div>
                <p className="font-semibold text-foreground text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role[language]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AppLandingTestimonials;
