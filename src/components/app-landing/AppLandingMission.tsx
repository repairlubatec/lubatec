import { AppSalesData } from '@/data/appSalesData';

interface Props {
  app: AppSalesData;
  language: 'pt' | 'en';
}

const AppLandingMission = ({ app, language }: Props) => {
  if (!app.missionStatement) return null;

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-amber-50 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-6">
            <span className="text-3xl">❤️</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
            {language === 'pt' ? 'A Nossa Missão' : 'Our Mission'}
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            {app.missionStatement[language]}
          </p>
          <div className="grid grid-cols-3 gap-6 max-w-md mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">100%</div>
              <div className="text-xs text-muted-foreground mt-1">
                {language === 'pt' ? 'Receita investida' : 'Revenue invested'}
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">🇦🇴</div>
              <div className="text-xs text-muted-foreground mt-1">
                {language === 'pt' ? 'Angola & África' : 'Angola & Africa'}
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">✝️</div>
              <div className="text-xs text-muted-foreground mt-1">
                {language === 'pt' ? 'Projectos cristãos' : 'Christian projects'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppLandingMission;
