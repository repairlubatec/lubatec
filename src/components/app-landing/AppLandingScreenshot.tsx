import { AppSalesData } from '@/data/appSalesData';

interface Props {
  app: AppSalesData;
  language: 'pt' | 'en';
}

const AppLandingScreenshot = ({ app, language }: Props) => {
  return (
    <section className="py-20 lg:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 flex justify-center">
            <div className="relative">
              <div className={`absolute -inset-6 bg-gradient-to-br ${app.colorFrom} ${app.colorTo} rounded-[3rem] opacity-20 blur-3xl`} />
              <img
                src={app.screenshot}
                alt={`${app.name} app preview`}
                className="relative w-56 md:w-64 rounded-[2rem] shadow-2xl"
              />
            </div>
          </div>
          <div className="flex-1 text-center lg:text-left">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
              {language === 'pt'
                ? 'Design intuitivo e moderno'
                : 'Intuitive and modern design'}
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              {language === 'pt'
                ? `O ${app.name} foi desenhado com foco na experiência do utilizador. Interface limpa, navegação fluida e tudo ao alcance de um toque.`
                : `${app.name} was designed with a focus on user experience. Clean interface, fluid navigation and everything at your fingertips.`}
            </p>
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              {[
                language === 'pt' ? '🎨 Design Moderno' : '🎨 Modern Design',
                language === 'pt' ? '⚡ Ultra Rápido' : '⚡ Ultra Fast',
                language === 'pt' ? '🔒 Seguro' : '🔒 Secure',
                language === 'pt' ? '📱 Offline' : '📱 Offline',
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-full bg-card border border-border/50 text-sm font-medium text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppLandingScreenshot;
