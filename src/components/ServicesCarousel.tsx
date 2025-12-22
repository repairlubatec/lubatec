import { useLanguage } from '@/contexts/LanguageContext';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import carouselTechOffice from '@/assets/carousel-tech-office.jpg';
import carouselMobileApp from '@/assets/carousel-mobile-app.jpg';
import carouselTeamDev from '@/assets/carousel-team-dev.jpg';

const ServicesCarousel = () => {
  const { language } = useLanguage();

  const slides = [
    {
      image: carouselTechOffice,
      titlePt: 'Soluções Empresariais',
      titleEn: 'Business Solutions',
      descPt: 'Tecnologia de ponta para transformar sua empresa',
      descEn: 'Cutting-edge technology to transform your business',
    },
    {
      image: carouselMobileApp,
      titlePt: 'Aplicativos Móveis',
      titleEn: 'Mobile Applications',
      descPt: 'Apps inovadores para Android e iOS',
      descEn: 'Innovative apps for Android and iOS',
    },
    {
      image: carouselTeamDev,
      titlePt: 'Desenvolvimento de Software',
      titleEn: 'Software Development',
      descPt: 'Equipe especializada em criar soluções sob medida',
      descEn: 'Specialized team in creating custom solutions',
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-foreground">
      <div className="container mx-auto px-4">
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent>
            {slides.map((slide, index) => (
              <CarouselItem key={index}>
                <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden">
                  <img
                    src={slide.image}
                    alt={language === 'pt' ? slide.titlePt : slide.titleEn}
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent" />
                  
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                    <h3 className="font-heading text-3xl md:text-4xl font-bold text-background mb-3">
                      {language === 'pt' ? slide.titlePt : slide.titleEn}
                    </h3>
                    <p className="text-background/80 text-lg md:text-xl max-w-2xl">
                      {language === 'pt' ? slide.descPt : slide.descEn}
                    </p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4 bg-background/20 border-background/30 text-background hover:bg-background/40" />
          <CarouselNext className="right-4 bg-background/20 border-background/30 text-background hover:bg-background/40" />
        </Carousel>
      </div>
    </section>
  );
};

export default ServicesCarousel;
