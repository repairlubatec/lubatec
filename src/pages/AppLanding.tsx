import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { getAppBySlug } from '@/data/appSalesData';
import AppLandingHero from '@/components/app-landing/AppLandingHero';
import AppLandingFeatures from '@/components/app-landing/AppLandingFeatures';
import AppLandingScreenshot from '@/components/app-landing/AppLandingScreenshot';
import AppLandingMission from '@/components/app-landing/AppLandingMission';
import AppLandingPricing from '@/components/app-landing/AppLandingPricing';
import AppLandingTestimonials from '@/components/app-landing/AppLandingTestimonials';
import AppLandingCTA from '@/components/app-landing/AppLandingCTA';
import { ArrowLeft } from 'lucide-react';

const AppLanding = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const app = getAppBySlug(slug || '');

  if (!app) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-4">
        <h1 className="text-2xl font-bold text-foreground">App não encontrado</h1>
        <Link to="/" className="text-primary hover:underline flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          {language === 'pt' ? 'Voltar ao início' : 'Back to home'}
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/#companies" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm font-medium">Lubatec</span>
          </Link>
          <div className="flex items-center gap-3">
            <img src={app.logo} alt={app.name} className="h-8 object-contain" />
            <span className="font-heading font-bold text-foreground">{app.name}</span>
          </div>
          <div className="flex gap-2">
            {app.appStoreUrl && app.appStoreUrl !== '#' && (
              <a href={app.appStoreUrl} target="_blank" rel="noopener noreferrer" className="hidden sm:flex items-center gap-1.5 bg-foreground text-background px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-foreground/90 transition-colors">
                App Store {app.paidPrice ? `— ${app.paidPrice}` : ''}
              </a>
            )}
          </div>
        </div>
      </nav>

      <main className="pt-16">
        <AppLandingHero app={app} language={language} />
        <AppLandingFeatures app={app} language={language} />
        <AppLandingScreenshot app={app} language={language} />
        <AppLandingMission app={app} language={language} />
        <AppLandingPricing app={app} language={language} />
        <AppLandingTestimonials app={app} language={language} />
        <AppLandingCTA app={app} language={language} />
      </main>

      {/* Footer */}
      <footer className="bg-[#080b14] border-t border-border/60 text-muted-foreground py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm opacity-70">
            © {new Date().getFullYear()} {app.name} — Lubatec. {language === 'pt' ? 'Todos os direitos reservados.' : 'All rights reserved.'}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default AppLanding;
