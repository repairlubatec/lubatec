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
    'nav.about': 'Sobre',
    'nav.services': 'Serviços',
    'nav.process': 'Processo',
    'nav.pricing': 'Preços',
    'nav.apps': 'Apps',
    'nav.contact': 'Contato',

    // Hero
    'hero.badge': 'Agência Digital · EUA & Global',
    'hero.title.1': 'Sites que',
    'hero.title.2': 'vendem',
    'hero.title.3': 'enquanto você dorme',
    'hero.subtitle': 'Criamos websites de alta conversão, automações de vendas e aplicativos para empresas nos EUA e no mundo todo. Design premium, resultados mensuráveis e pagamento em dólar.',
    'hero.cta.quote': 'Solicitar Orçamento Grátis',
    'hero.cta.pricing': 'Ver Planos e Preços',
    'hero.trust': 'Pagamento seguro via cartão • Atendimento em PT & EN',
    'hero.stat.1': 'Projetos entregues',
    'hero.stat.2': 'Apps publicados',
    'hero.stat.3': 'Clientes satisfeitos',
    'hero.stat.4': 'Países atendidos',

    // Services
    'services.title': 'Nossos Serviços',
    'services.subtitle': 'Tudo o que sua empresa precisa para crescer na era digital',
    'services.websites.title': 'Criação de Websites',
    'services.websites.description': 'Sites institucionais, landing pages e lojas virtuais com design premium, otimizados para SEO e conversão. Entrega rápida e responsividade total.',
    'services.websites.tag': 'A partir de $999',
    'services.automation.title': 'Automação de Vendas',
    'services.automation.description': 'Pipelines de CRM, follow-up automático por WhatsApp e e-mail, chatbots e integrações que fazem sua operação vender 24/7 sem esforço manual.',
    'services.automation.tag': 'A partir de $799',
    'services.apps.title': 'Aplicativos iOS & Android',
    'services.apps.description': 'Desenvolvimento de aplicativos móveis nativos e híbridos com design moderno, alta performance e publicação nas lojas App Store e Google Play.',
    'services.apps.tag': 'A partir de $2.999',
    'services.payments.title': 'Pagamentos Internacionais',
    'services.payments.description': 'Implementação de gateways de pagamento (Stripe, Paddle, PayPal) para que você receba em Dólar de clientes nos EUA e no mundo todo.',
    'services.payments.tag': 'Integração completa',
    'services.ecommerce.title': 'Lojas Virtuais',
    'services.ecommerce.description': 'E-commerces completos com gestão de produtos, pagamentos e entregas integrados.',
    'services.booking.title': 'Sites de Agendamento',
    'services.booking.description': 'Plataformas de agendamento online para clínicas, salões e serviços.',
    'services.graphics.title': 'Design & Identidade Visual',
    'services.graphics.description': 'Logotipos, identidade visual e peças de marketing com padrão internacional.',
    'services.more': 'Ver detalhes',

    // Process
    'process.title': 'Como Trabalhamos',
    'process.subtitle': 'Um processo simples e transparente do primeiro contato à entrega',
    'process.step1.title': 'Descoberta',
    'process.step1.description': 'Entendemos seu negócio, objetivos e público-alvo. Definimos juntos o escopo e o orçamento — sem surpresas.',
    'process.step2.title': 'Design & Estratégia',
    'process.step2.description': 'Criamos wireframes e o design visual completo para sua aprovação antes de escrever qualquer linha de código.',
    'process.step3.title': 'Desenvolvimento',
    'process.step3.description': 'Construção ágil com atualizações constantes. Você acompanha o progresso em tempo real com acesso antecipado.',
    'process.step4.title': 'Lançamento & Suporte',
    'process.step4.description': 'Publicamos, testamos e treinamos a sua equipe. Suporte contínuo para garantir que tudo funcione perfeitamente.',

    // Pricing
    'pricing.title': 'Planos & Preços',
    'pricing.subtitle': 'Preços em Dólar (USD) · Pagamento seguro internacional · Sem taxas escondidas',
    'pricing.popular': 'Mais popular',
    'pricing.essential.name': 'Essencial',
    'pricing.essential.price': '$999',
    'pricing.essential.period': 'pagamento único',
    'pricing.essential.description': 'Perfeito para empresas que estão a criar a sua presença digital.',
    'pricing.essential.f1': 'Website profissional até 5 páginas',
    'pricing.essential.f2': 'Design 100% personalizado',
    'pricing.essential.f3': 'Responsivo (mobile, tablet, desktop)',
    'pricing.essential.f4': 'Otimização SEO básica',
    'pricing.essential.f5': 'Formulário de contato + WhatsApp',
    'pricing.essential.f6': '1 rodada de revisões',
    'pricing.growth.name': 'Crescimento',
    'pricing.growth.price': '$2.499',
    'pricing.growth.period': 'pagamento único',
    'pricing.growth.description': 'Para empresas prontas para escalar vendas e automatizar processos.',
    'pricing.growth.f1': 'Tudo do plano Essencial',
    'pricing.growth.f2': 'Website até 15 páginas + blog',
    'pricing.growth.f3': 'Automação de vendas (CRM + WhatsApp)',
    'pricing.growth.f4': 'Integração com Google Analytics',
    'pricing.growth.f5': 'Landing page de conversão',
    'pricing.growth.f6': '3 rodadas de revisões',
    'pricing.growth.f7': 'Suporte por 60 dias',
    'pricing.premium.name': 'Premium',
    'pricing.premium.price': '$4.999+',
    'pricing.premium.period': 'sob medida',
    'pricing.premium.description': 'Soluções completas: app móvel, automação avançada e pagamentos internacionais.',
    'pricing.premium.f1': 'Tudo do plano Crescimento',
    'pricing.premium.f2': 'Aplicativo iOS & Android',
    'pricing.premium.f3': 'Pagamentos internacionais (Stripe/Paddle)',
    'pricing.premium.f4': 'Automação avançada de funil de vendas',
    'pricing.premium.f5': 'Painel administrativo personalizado',
    'pricing.premium.f6': 'Suporte prioritário por 90 dias',
    'pricing.cta': 'Contratar Agora',
    'pricing.custom': 'Precisa de algo diferente? Fale conosco',
    'pricing.custom.cta': 'Solicitar Orçamento Personalizado',
    'pricing.secure': '🔒 Pagamento seguro · Fatura oficial · Suporte em PT & EN',

    // Apps
    'apps.title': 'Nossos Apps',
    'apps.subtitle': 'Aplicativos que já estão a transformar negócios e vidas',
    'apps.store': 'Ver na App Store',
    'apps.comingSoon': 'Em breve',

    // About
    'about.title': 'Sobre Nós',
    'about.subtitle': 'Sua parceira digital no mercado americano',
    'about.description': 'A Lubatec é uma empresa de tecnologia sediada em Lubango, Angola, que atende clientes nos EUA e no mundo todo. Com uma equipe apaixonada por inovação, desenvolvemos websites, automações de vendas e aplicativos que transformam a maneira como as empresas operam — com padrão de qualidade internacional.',
    'about.mission.title': 'Missão',
    'about.mission.text': 'Fornecer soluções tecnológicas inovadoras que impulsionem o crescimento e a transformação digital das empresas — do Brasil a Angola aos Estados Unidos.',
    'about.vision.title': 'Visão',
    'about.vision.text': 'Ser a principal referência em tecnologia e inovação digital para empresas lusófonas e o mercado americano.',
    'about.values.title': 'Valores',
    'about.values.text': 'Inovação, Excelência, Integridade, Compromisso com o cliente e Trabalho em equipe.',

    // Contact
    'contact.title': 'Entre em Contato',
    'contact.subtitle': 'Vamos conversar sobre o seu projeto — resposta em até 24 horas',
    'contact.form.name': 'Nome',
    'contact.form.email': 'Email',
    'contact.form.message': 'Mensagem',
    'contact.form.submit': 'Enviar Mensagem',
    'contact.form.success': 'Mensagem enviada com sucesso!',
    'contact.form.service': 'Serviço de interesse',
    'contact.form.service.websites': 'Criação de Website',
    'contact.form.service.automation': 'Automação de Vendas',
    'contact.form.service.apps': 'Aplicativo Móvel',
    'contact.form.service.payments': 'Pagamentos Internacionais',
    'contact.form.service.other': 'Outro',
    'contact.form.budget': 'Orçamento aproximado',
    'contact.form.budget.1': 'Até $1.000',
    'contact.form.budget.2': '$1.000 – $3.000',
    'contact.form.budget.3': '$3.000 – $5.000',
    'contact.form.budget.4': '$5.000+',
    'contact.info.location': 'Localização',
    'contact.info.email': 'Email',
    'contact.info.phone': 'Telefone',
    'contact.whatsapp': 'Falar via WhatsApp',
    'contact.hours': 'Atendimento: Seg – Sex, 9h às 18h (GMT+1)',
    'contact.langs': 'Atendemos em Português e English',

    // Footer
    'footer.rights': 'Todos os direitos reservados',
    'footer.description': 'Design premium, automação e aplicativos para empresas que querem crescer nos EUA e no mundo.',
    'footer.services': 'Serviços',
    'footer.company': 'Empresa',
    'footer.legal': 'Legal',
    'footer.payments': 'Pagamentos aceitos',
    'footer.madeIn': 'Feito com ❤️ em Angola para o mundo',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.process': 'Process',
    'nav.pricing': 'Pricing',
    'nav.apps': 'Apps',
    'nav.contact': 'Contact',

    // Hero
    'hero.badge': 'Digital Agency · USA & Global',
    'hero.title.1': 'Websites that',
    'hero.title.2': 'sell',
    'hero.title.3': 'while you sleep',
    'hero.subtitle': 'We build high-converting websites, sales automations and mobile apps for businesses in the USA and worldwide. Premium design, measurable results and dollar payments.',
    'hero.cta.quote': 'Get a Free Quote',
    'hero.cta.pricing': 'View Plans & Pricing',
    'hero.trust': 'Secure card payment • Support in EN & PT',
    'hero.stat.1': 'Projects delivered',
    'hero.stat.2': 'Apps published',
    'hero.stat.3': 'Happy clients',
    'hero.stat.4': 'Countries served',

    // Services
    'services.title': 'Our Services',
    'services.subtitle': 'Everything your business needs to grow in the digital age',
    'services.websites.title': 'Website Development',
    'services.websites.description': 'Corporate sites, landing pages and online stores with premium design, optimized for SEO and conversion. Fast delivery and full responsiveness.',
    'services.websites.tag': 'From $999',
    'services.automation.title': 'Sales Automation',
    'services.automation.description': 'CRM pipelines, automatic WhatsApp and email follow-up, chatbots and integrations that make your operation sell 24/7 without manual effort.',
    'services.automation.tag': 'From $799',
    'services.apps.title': 'iOS & Android Apps',
    'services.apps.description': 'Native and hybrid mobile app development with modern design, high performance and publication on the App Store and Google Play.',
    'services.apps.tag': 'From $2,999',
    'services.payments.title': 'International Payments',
    'services.payments.description': 'Payment gateway implementation (Stripe, Paddle, PayPal) so you can receive in US Dollars from clients in the USA and worldwide.',
    'services.payments.tag': 'Full integration',
    'services.ecommerce.title': 'Online Stores',
    'services.ecommerce.description': 'Complete e-commerce with product management, payments and delivery integrations.',
    'services.booking.title': 'Booking Websites',
    'services.booking.description': 'Online scheduling platforms for clinics, salons and service providers.',
    'services.graphics.title': 'Design & Brand Identity',
    'services.graphics.description': 'Logos, visual identity and marketing pieces with international standards.',
    'services.more': 'View details',

    // Process
    'process.title': 'How We Work',
    'process.subtitle': 'A simple and transparent process from first contact to launch',
    'process.step1.title': 'Discovery',
    'process.step1.description': "We learn about your business, goals and audience. Together we define scope and budget — no surprises.",
    'process.step2.title': 'Design & Strategy',
    'process.step2.description': 'We create wireframes and full visual design for your approval before writing any line of code.',
    'process.step3.title': 'Development',
    'process.step3.description': 'Agile build with constant updates. You follow progress in real time with early access.',
    'process.step4.title': 'Launch & Support',
    'process.step4.description': 'We deploy, test and train your team. Ongoing support to make sure everything works perfectly.',

    // Pricing
    'pricing.title': 'Plans & Pricing',
    'pricing.subtitle': 'Prices in US Dollars (USD) · Secure international payment · No hidden fees',
    'pricing.popular': 'Most popular',
    'pricing.essential.name': 'Essential',
    'pricing.essential.price': '$999',
    'pricing.essential.period': 'one-time payment',
    'pricing.essential.description': 'Perfect for businesses building their digital presence.',
    'pricing.essential.f1': 'Professional website up to 5 pages',
    'pricing.essential.f2': '100% custom design',
    'pricing.essential.f3': 'Fully responsive (mobile, tablet, desktop)',
    'pricing.essential.f4': 'Basic SEO optimization',
    'pricing.essential.f5': 'Contact form + WhatsApp',
    'pricing.essential.f6': '1 round of revisions',
    'pricing.growth.name': 'Growth',
    'pricing.growth.price': '$2,499',
    'pricing.growth.period': 'one-time payment',
    'pricing.growth.description': 'For businesses ready to scale sales and automate processes.',
    'pricing.growth.f1': 'Everything in Essential',
    'pricing.growth.f2': 'Website up to 15 pages + blog',
    'pricing.growth.f3': 'Sales automation (CRM + WhatsApp)',
    'pricing.growth.f4': 'Google Analytics integration',
    'pricing.growth.f5': 'Conversion landing page',
    'pricing.growth.f6': '3 rounds of revisions',
    'pricing.growth.f7': '60 days of support',
    'pricing.premium.name': 'Premium',
    'pricing.premium.price': '$4,999+',
    'pricing.premium.period': 'custom',
    'pricing.premium.description': 'Complete solutions: mobile app, advanced automation and international payments.',
    'pricing.premium.f1': 'Everything in Growth',
    'pricing.premium.f2': 'iOS & Android mobile app',
    'pricing.premium.f3': 'International payments (Stripe/Paddle)',
    'pricing.premium.f4': 'Advanced sales funnel automation',
    'pricing.premium.f5': 'Custom admin dashboard',
    'pricing.premium.f6': 'Priority support for 90 days',
    'pricing.cta': 'Hire Now',
    'pricing.custom': 'Need something different? Talk to us',
    'pricing.custom.cta': 'Request a Custom Quote',
    'pricing.secure': '🔒 Secure payment · Official invoice · Support in EN & PT',

    // Apps
    'apps.title': 'Our Apps',
    'apps.subtitle': 'Applications already transforming businesses and lives',
    'apps.store': 'View on the App Store',
    'apps.comingSoon': 'Coming soon',

    // About
    'about.title': 'About Us',
    'about.subtitle': 'Your digital partner in the American market',
    'about.description': 'Lubatec is a technology company based in Lubango, Angola, serving clients in the USA and worldwide. With a team passionate about innovation, we build websites, sales automations and mobile apps that transform how businesses operate — with international quality standards.',
    'about.mission.title': 'Mission',
    'about.mission.text': 'Provide innovative technological solutions that drive growth and digital transformation for businesses — from Brazil and Angola to the United States.',
    'about.vision.title': 'Vision',
    'about.vision.text': 'To be the leading reference in technology and digital innovation for Portuguese-speaking companies and the American market.',
    'about.values.title': 'Values',
    'about.values.text': 'Innovation, Excellence, Integrity, Customer Commitment, and Teamwork.',

    // Contact
    'contact.title': 'Get in Touch',
    'contact.subtitle': 'Let\'s talk about your project — reply within 24 hours',
    'contact.form.name': 'Name',
    'contact.form.email': 'Email',
    'contact.form.message': 'Message',
    'contact.form.submit': 'Send Message',
    'contact.form.success': 'Message sent successfully!',
    'contact.form.service': 'Service of interest',
    'contact.form.service.websites': 'Website Development',
    'contact.form.service.automation': 'Sales Automation',
    'contact.form.service.apps': 'Mobile App',
    'contact.form.service.payments': 'International Payments',
    'contact.form.service.other': 'Other',
    'contact.form.budget': 'Approximate budget',
    'contact.form.budget.1': 'Up to $1,000',
    'contact.form.budget.2': '$1,000 – $3,000',
    'contact.form.budget.3': '$3,000 – $5,000',
    'contact.form.budget.4': '$5,000+',
    'contact.info.location': 'Location',
    'contact.info.email': 'Email',
    'contact.info.phone': 'Phone',
    'contact.whatsapp': 'Chat on WhatsApp',
    'contact.hours': 'Hours: Mon – Fri, 9am to 6pm (GMT+1)',
    'contact.langs': 'We serve you in English and Português',

    // Footer
    'footer.rights': 'All rights reserved',
    'footer.description': 'Premium design, automation and apps for businesses that want to grow in the USA and worldwide.',
    'footer.services': 'Services',
    'footer.company': 'Company',
    'footer.legal': 'Legal',
    'footer.payments': 'Accepted payments',
    'footer.madeIn': 'Made with ❤️ in Angola for the world',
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
