import { AppSalesData } from '@/data/appSalesData';
import { Apple, BarChart3, Bell, BookOpen, Building2, Calendar, Car, ChartLine, CloudSun, Dumbbell, FileText, Heart, MapPin, Music, Navigation, Search, Sprout, Target, Timer, Tractor, TrendingUp, Users, Wallet } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Apple, BarChart3, Bell, BookOpen, Building2, Calendar, Car, ChartLine, CloudSun,
  Dumbbell, FileText, Heart, MapPin, Music, Navigation, Search, Sprout, Target,
  Timer, Tractor, TrendingUp, Users, Wallet,
};

interface Props {
  app: AppSalesData;
  language: 'pt' | 'en';
}

const AppLandingFeatures = ({ app, language }: Props) => {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            {language === 'pt' ? 'Funcionalidades' : 'Features'}
          </h2>
          <p className="text-muted-foreground text-lg">
            {language === 'pt'
              ? 'Tudo o que precisa, num só aplicativo.'
              : 'Everything you need, in one app.'}
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {app.features.map((feature, i) => {
            const Icon = iconMap[feature.icon] || Target;
            return (
              <div
                key={i}
                className="group p-6 rounded-2xl bg-card border border-border/50 hover:shadow-card transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${app.colorFrom} ${app.colorTo} flex items-center justify-center mb-4`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-heading font-bold text-foreground mb-2">
                  {feature.title[language]}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description[language]}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AppLandingFeatures;
