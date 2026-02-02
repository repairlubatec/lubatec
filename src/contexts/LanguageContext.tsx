import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'pt' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  pt: {
    // Navigation
    'nav.home': 'Início',
    'nav.about': 'Sobre Nós',
    'nav.services': 'Serviços',
    'nav.companies': 'Empresas',
    'nav.contact': 'Contato',

    // Hero
    'hero.title': 'Soluções Digitais & Empresariais',
    'hero.subtitle': 'Transformamos ideias em tecnologia de ponta. Desenvolvimento de software, aplicativos móveis e plataformas web inovadoras para impulsionar o seu negócio.',
    'hero.cta.quote': 'Solicitar Orçamento',
    'hero.cta.contact': 'Fale Conosco',

    // About
    'about.title': 'Sobre Nós',
    'about.subtitle': 'Conheça a Lubatec',
    'about.description': 'A Lubatec é uma empresa de tecnologia sediada em Lubango, Angola, especializada em soluções digitais e empresariais. Com uma equipe apaixonada por inovação, desenvolvemos software, aplicativos móveis e plataformas web que transformam a maneira como as empresas operam.',
    'about.mission.title': 'Missão',
    'about.mission.text': 'Fornecer soluções tecnológicas inovadoras que impulsionem o crescimento e a transformação digital das empresas angolanas.',
    'about.vision.title': 'Visão',
    'about.vision.text': 'Ser a principal referência em tecnologia e inovação digital em Angola e na região da África Austral.',
    'about.values.title': 'Valores',
    'about.values.text': 'Inovação, Excelência, Integridade, Compromisso com o cliente e Trabalho em equipe.',

    // Services
    'services.title': 'Nossos Serviços',
    'services.subtitle': 'Soluções completas para o seu negócio',
    'services.apps.title': 'Aplicativos Android e iOS',
    'services.apps.description': 'Desenvolvimento de aplicativos móveis nativos e híbridos com design moderno e alta performance.',
    'services.websites.title': 'Websites Profissionais',
    'services.websites.description': 'Criação de sites responsivos, otimizados para SEO e com design personalizado.',
    'services.digital.title': 'Soluções Digitais',
    'services.digital.description': 'Plataformas personalizadas para atender às necessidades específicas do seu negócio.',
    'services.business.title': 'Soluções Empresariais',
    'services.business.description': 'Sistemas integrados de gestão empresarial, ERP e automação de processos.',
    'services.software.title': 'Venda de Softwares',
    'services.software.description': 'Licenciamento e distribuição de software de qualidade para empresas.',
    'services.ecommerce.title': 'Lojas Virtuais',
    'services.ecommerce.description': 'Criação de lojas online completas com gestão de produtos, pagamentos e entregas.',
    'services.booking.title': 'Sites de Agendamentos',
    'services.booking.description': 'Plataformas de agendamento online para clínicas, salões, consultórios e serviços.',
    'services.graphics.title': 'Criações Gráficas',
    'services.graphics.description': 'Design de logotipos, identidade visual, materiais de marketing e peças gráficas.',

    // Companies
    'companies.title': 'Empresas do Grupo',
    'companies.subtitle': 'Marcas que fazem parte da Lubatec',
    'companies.empregaja.description': 'Plataforma digital de emprego que conecta profissionais a oportunidades em Angola.',
    'companies.metafit.description': 'Soluções digitais inovadoras voltadas para nutrição e bem-estar.',
    'companies.shekinah.description': 'Aplicativo devocional cristão com conteúdos bíblicos e orações diárias.',
    'companies.ruralpro.description': 'Plataforma de gestão agrícola para produtores rurais angolanos.',
    'companies.metafitpro.description': 'Aplicativo profissional de fitness e treinos personalizados.',

    // Contact
    'contact.title': 'Entre em Contato',
    'contact.subtitle': 'Vamos conversar sobre o seu projeto',
    'contact.form.name': 'Nome',
    'contact.form.email': 'Email',
    'contact.form.message': 'Mensagem',
    'contact.form.submit': 'Enviar Mensagem',
    'contact.form.success': 'Mensagem enviada com sucesso!',
    'contact.info.location': 'Localização',
    'contact.info.email': 'Email',
    'contact.info.phone': 'Telefone',
    'contact.whatsapp': 'Falar via WhatsApp',

    // Footer
    'footer.rights': 'Todos os direitos reservados',
    'footer.description': 'Transformando ideias em soluções digitais inovadoras.',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.services': 'Services',
    'nav.companies': 'Companies',
    'nav.contact': 'Contact',

    // Hero
    'hero.title': 'Digital & Business Solutions',
    'hero.subtitle': 'We transform ideas into cutting-edge technology. Software development, mobile apps, and innovative web platforms to boost your business.',
    'hero.cta.quote': 'Request a Quote',
    'hero.cta.contact': 'Contact Us',

    // About
    'about.title': 'About Us',
    'about.subtitle': 'Get to Know Lubatec',
    'about.description': 'Lubatec is a technology company based in Lubango, Angola, specializing in digital and business solutions. With a team passionate about innovation, we develop software, mobile applications, and web platforms that transform how businesses operate.',
    'about.mission.title': 'Mission',
    'about.mission.text': 'Provide innovative technological solutions that drive growth and digital transformation for Angolan businesses.',
    'about.vision.title': 'Vision',
    'about.vision.text': 'To be the leading reference in technology and digital innovation in Angola and the Southern Africa region.',
    'about.values.title': 'Values',
    'about.values.text': 'Innovation, Excellence, Integrity, Customer Commitment, and Teamwork.',

    // Services
    'services.title': 'Our Services',
    'services.subtitle': 'Complete solutions for your business',
    'services.apps.title': 'Android & iOS Apps',
    'services.apps.description': 'Development of native and hybrid mobile applications with modern design and high performance.',
    'services.websites.title': 'Professional Websites',
    'services.websites.description': 'Creation of responsive websites, SEO optimized with custom design.',
    'services.digital.title': 'Digital Solutions',
    'services.digital.description': 'Custom platforms to meet the specific needs of your business.',
    'services.business.title': 'Business Solutions',
    'services.business.description': 'Integrated business management systems, ERP, and process automation.',
    'services.software.title': 'Software Sales',
    'services.software.description': 'Quality software licensing and distribution for businesses.',
    'services.ecommerce.title': 'E-commerce Stores',
    'services.ecommerce.description': 'Complete online stores with product management, payments, and delivery systems.',
    'services.booking.title': 'Booking Websites',
    'services.booking.description': 'Online scheduling platforms for clinics, salons, offices, and services.',
    'services.graphics.title': 'Graphic Design',
    'services.graphics.description': 'Logo design, visual identity, marketing materials, and graphic pieces.',

    // Companies
    'companies.title': 'Our Companies',
    'companies.subtitle': 'Brands that are part of Lubatec',
    'companies.empregaja.description': 'Digital employment platform connecting professionals to opportunities in Angola.',
    'companies.metafit.description': 'Innovative digital solutions focused on nutrition and wellness.',
    'companies.shekinah.description': 'Christian devotional app with biblical content and daily prayers.',
    'companies.ruralpro.description': 'Agricultural management platform for Angolan rural producers.',
    'companies.metafitpro.description': 'Professional fitness app with personalized workout plans.',

    // Contact
    'contact.title': 'Get in Touch',
    'contact.subtitle': "Let's talk about your project",
    'contact.form.name': 'Name',
    'contact.form.email': 'Email',
    'contact.form.message': 'Message',
    'contact.form.submit': 'Send Message',
    'contact.form.success': 'Message sent successfully!',
    'contact.info.location': 'Location',
    'contact.info.email': 'Email',
    'contact.info.phone': 'Phone',
    'contact.whatsapp': 'Chat on WhatsApp',

    // Footer
    'footer.rights': 'All rights reserved',
    'footer.description': 'Transforming ideas into innovative digital solutions.',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('pt');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
