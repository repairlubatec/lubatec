import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { appsData } from '@/data/appSalesData';

const Companies = () => {
  const { t, language } = useLanguage();

  return (
    <section id="apps" className="py-20 lg:py-32 relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">
            {t('nav.apps')}
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
            {t('apps.subtitle')}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {appsData.map((app) => (
            <Link
              key={app.slug}
              to={`/apps/${app.slug}`}
              className={`group relative p-6 rounded-2xl bg-gradient-to-br ${app.colorFrom}/10 ${app.colorTo}/10 border border-border/60 hover:border-primary/40 hover:shadow-card transition-all duration-300 block hover-lift`}
            >
              <div className="flex justify-center mb-4">
                <div className="w-24 h-24 flex items-center justify-center bg-card rounded-xl shadow-sm p-3 group-hover:scale-105 transition-transform duration-300">
                  <img src={app.logo} alt={app.name} className="max-w-full max-h-full object-contain" />
                </div>
              </div>

              <div className="text-center">
                <h3 className="font-heading text-lg font-bold text-foreground mb-2">
                  {app.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                  {app.tagline[language]}
                </p>

                {app.paidPrice && (
                  <div className="mb-3">
                    <span className="inline-block bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full">
                      {app.paidPrice}
                    </span>
                  </div>
                )}

                <div className="space-y-2">
                  <div className="flex items-center justify-center gap-2 flex-wrap">
                    {app.appStoreUrl && app.appStoreUrl !== '#' && (
                      <span className="flex items-center gap-1.5 bg-foreground text-background px-3 py-1.5 rounded-lg text-xs font-semibold">
                        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                        </svg>
                        App Store
                      </span>
                    )}
                    {app.playStoreComingSoon ? (
                      <span className="flex items-center gap-1.5 bg-muted text-muted-foreground px-3 py-1.5 rounded-lg text-xs font-semibold">
                        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                          <path d="M3.609 1.814L13.792 12 3.61 22.186a1.004 1.004 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
                        </svg>
                        {language === 'pt' ? 'Em breve' : 'Coming soon'}
                      </span>
                    ) : app.playStoreUrl && app.playStoreUrl !== '#' ? (
                      <span className="flex items-center gap-1.5 bg-foreground text-background px-3 py-1.5 rounded-lg text-xs font-semibold">
                        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                          <path d="M3.609 1.814L13.792 12 3.61 22.186a1.004 1.004 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
                        </svg>
                        Play Store
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Developer page link */}
        <div className="text-center mt-12">
          <a
            href="https://apps.apple.com/developer/fausto-raimundo-tutuvala-da-silva/id1860852923"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
            </svg>
            {language === 'pt' ? 'Ver todos os apps na Apple App Store' : 'View all apps on Apple App Store'}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Companies;
