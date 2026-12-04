import { AppSalesData } from '@/data/appSalesData';
import { Button } from '@/components/ui/button';

interface Props {
  app: AppSalesData;
  language: 'pt' | 'en';
}

const AppLandingHero = ({ app, language }: Props) => {
  return (
    <section className={`relative overflow-hidden bg-gradient-to-br ${app.colorFrom} ${app.colorTo} py-20 lg:py-32`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.15),transparent_70%)]" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <img src={app.logo} alt={app.name} className="h-6 object-contain" />
              <span className="text-white/90 text-sm font-medium">{app.name}</span>
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              {app.tagline[language]}
            </h1>
            <p className="text-lg md:text-xl text-white/85 mb-8 max-w-xl mx-auto lg:mx-0">
              {app.description[language]}
            </p>

            {/* Mission statement for Bible Master */}
            {app.missionStatement && (
              <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4 mb-8 max-w-xl mx-auto lg:mx-0 border border-white/20">
                <p className="text-white/90 text-sm leading-relaxed italic">
                  ❤️ {app.missionStatement[language]}
                </p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              {/* App Store button */}
              {app.appStoreUrl && app.appStoreUrl !== '#' ? (
                <a href={app.appStoreUrl} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="w-full sm:w-auto bg-white text-foreground hover:bg-white/90 gap-2 font-semibold text-base px-8">
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    </svg>
                    App Store {app.paidPrice ? `— ${app.paidPrice}` : ''}
                  </Button>
                </a>
              ) : null}

              {/* Play Store / Web App button */}
              {app.webAppUrl ? (
                <a href={app.webAppUrl} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10 gap-2 font-semibold text-base px-8">
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                      <path d="M3.609 1.814L13.792 12 3.61 22.186a1.004 1.004 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
                    </svg>
                    {language === 'pt' ? 'Experimentar online' : 'Try it online'}
                  </Button>
                </a>
              ) : app.playStoreComingSoon ? (
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10 gap-2 font-semibold text-base px-8 cursor-default opacity-80" disabled>
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a1.004 1.004 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
                  </svg>
                  Play Store — {language === 'pt' ? 'Em breve' : 'Coming soon'}
                </Button>
              ) : app.playStoreUrl && app.playStoreUrl !== '#' ? (
                <a href={app.playStoreUrl} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10 gap-2 font-semibold text-base px-8">
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                      <path d="M3.609 1.814L13.792 12 3.61 22.186a1.004 1.004 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
                    </svg>
                    Google Play
                  </Button>
                </a>
              ) : null}
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-white/10 rounded-[3rem] blur-2xl" />
              <img
                src={app.screenshot}
                alt={`${app.name} screenshot`}
                className="relative w-64 md:w-72 rounded-[2rem] shadow-2xl border-4 border-white/20"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppLandingHero;
