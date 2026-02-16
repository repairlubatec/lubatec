import screenshotMetafitNutri from '@/assets/screenshot-metafit-nutri.jpg';
import screenshotShekinah from '@/assets/screenshot-shekinah.jpg';
import screenshotRuralPro from '@/assets/screenshot-ruralpro.jpg';
import screenshotMetafitPro from '@/assets/screenshot-metafit-pro.jpg';
import screenshotEmpregaja from '@/assets/screenshot-empregaja.jpg';

import metafitNutriLogo from '@/assets/metafit-nutri-logo.png';
import shekinahLogo from '@/assets/shekinah-logo.png';
import ruralproLogo from '@/assets/ruralpro-logo.png';
import metafitProLogo from '@/assets/metafit-pro-logo.png';
import empregajaLogo from '@/assets/empregaja-logo.png';

export interface AppFeature {
  icon: string;
  title: { pt: string; en: string };
  description: { pt: string; en: string };
}

export interface AppPlan {
  name: { pt: string; en: string };
  price: string;
  period: { pt: string; en: string };
  features: { pt: string; en: string }[];
  highlighted?: boolean;
}

export interface AppTestimonial {
  name: string;
  role: { pt: string; en: string };
  text: { pt: string; en: string };
  rating: number;
}

export interface AppSalesData {
  slug: string;
  name: string;
  logo: string;
  tagline: { pt: string; en: string };
  description: { pt: string; en: string };
  screenshot: string;
  colorFrom: string;
  colorTo: string;
  textColor: string;
  playStoreUrl: string;
  appStoreUrl: string;
  features: AppFeature[];
  plans: AppPlan[];
  testimonials: AppTestimonial[];
}

export const appsData: AppSalesData[] = [
  {
    slug: 'metafit-nutri',
    name: 'Metafit Nutri',
    logo: metafitNutriLogo,
    tagline: {
      pt: 'A sua nutrição inteligente',
      en: 'Your smart nutrition',
    },
    description: {
      pt: 'Acompanhe sua alimentação, conte calorias e alcance seus objetivos nutricionais com o Metafit Nutri. O app mais completo de nutrição em Angola.',
      en: 'Track your diet, count calories and reach your nutritional goals with Metafit Nutri. The most complete nutrition app in Angola.',
    },
    screenshot: screenshotMetafitNutri,
    colorFrom: 'from-sky-500',
    colorTo: 'to-cyan-500',
    textColor: 'text-sky-600',
    playStoreUrl: '#',
    appStoreUrl: '#',
    features: [
      { icon: 'Apple', title: { pt: 'Contador de Calorias', en: 'Calorie Counter' }, description: { pt: 'Registe refeições e acompanhe sua ingestão calórica diária.', en: 'Log meals and track your daily calorie intake.' } },
      { icon: 'ChartLine', title: { pt: 'Planos Alimentares', en: 'Meal Plans' }, description: { pt: 'Planos personalizados criados por nutricionistas.', en: 'Personalized plans created by nutritionists.' } },
      { icon: 'Bell', title: { pt: 'Lembretes', en: 'Reminders' }, description: { pt: 'Notificações para refeições e hidratação.', en: 'Notifications for meals and hydration.' } },
      { icon: 'Target', title: { pt: 'Metas Personalizadas', en: 'Custom Goals' }, description: { pt: 'Defina objetivos de peso, macros e nutrientes.', en: 'Set weight, macro and nutrient goals.' } },
    ],
    plans: [
      { name: { pt: 'Gratuito', en: 'Free' }, price: '0 Kz', period: { pt: '/mês', en: '/month' }, features: [{ pt: 'Registro de refeições', en: 'Meal logging' }, { pt: 'Contador básico', en: 'Basic counter' }, { pt: 'Receitas limitadas', en: 'Limited recipes' }] },
      { name: { pt: 'Premium', en: 'Premium' }, price: '2.500 Kz', period: { pt: '/mês', en: '/month' }, highlighted: true, features: [{ pt: 'Tudo do Gratuito', en: 'Everything in Free' }, { pt: 'Planos personalizados', en: 'Custom plans' }, { pt: 'Consulta com nutricionista', en: 'Nutritionist consult' }, { pt: 'Sem anúncios', en: 'Ad-free' }] },
      { name: { pt: 'Anual', en: 'Annual' }, price: '20.000 Kz', period: { pt: '/ano', en: '/year' }, features: [{ pt: 'Tudo do Premium', en: 'Everything in Premium' }, { pt: 'Economia de 40%', en: '40% savings' }, { pt: 'Acesso antecipado', en: 'Early access' }] },
    ],
    testimonials: [
      { name: 'Ana M.', role: { pt: 'Estudante', en: 'Student' }, text: { pt: 'Perdi 8kg em 3 meses usando o Metafit Nutri. Muito fácil de usar!', en: 'I lost 8kg in 3 months using Metafit Nutri. Very easy to use!' }, rating: 5 },
      { name: 'Carlos S.', role: { pt: 'Atleta', en: 'Athlete' }, text: { pt: 'Excelente para controlar macros e nutrientes antes das competições.', en: 'Excellent for tracking macros before competitions.' }, rating: 5 },
      { name: 'Maria J.', role: { pt: 'Mãe', en: 'Mother' }, text: { pt: 'Agora consigo planear refeições saudáveis para toda a família.', en: 'Now I can plan healthy meals for the whole family.' }, rating: 4 },
    ],
  },
  {
    slug: 'deus-vivo-shekinah',
    name: 'Deus Vivo Shekinah',
    logo: shekinahLogo,
    tagline: {
      pt: 'Sua fé mais perto de Deus',
      en: 'Your faith closer to God',
    },
    description: {
      pt: 'Devocional diário, versículos bíblicos, orações e conteúdos cristãos para fortalecer sua caminhada espiritual todos os dias.',
      en: 'Daily devotionals, Bible verses, prayers and Christian content to strengthen your spiritual journey every day.',
    },
    screenshot: screenshotShekinah,
    colorFrom: 'from-purple-500',
    colorTo: 'to-violet-600',
    textColor: 'text-purple-600',
    playStoreUrl: '#',
    appStoreUrl: '#',
    features: [
      { icon: 'BookOpen', title: { pt: 'Devocional Diário', en: 'Daily Devotional' }, description: { pt: 'Mensagens inspiradoras todos os dias.', en: 'Inspiring messages every day.' } },
      { icon: 'Heart', title: { pt: 'Orações Guiadas', en: 'Guided Prayers' }, description: { pt: 'Orações para diferentes momentos da vida.', en: 'Prayers for different moments in life.' } },
      { icon: 'Music', title: { pt: 'Hinos e Louvores', en: 'Hymns & Worship' }, description: { pt: 'Biblioteca de músicas cristãs.', en: 'Christian music library.' } },
      { icon: 'Users', title: { pt: 'Comunidade', en: 'Community' }, description: { pt: 'Partilhe e conecte-se com outros fiéis.', en: 'Share and connect with other believers.' } },
    ],
    plans: [
      { name: { pt: 'Gratuito', en: 'Free' }, price: '0 Kz', period: { pt: '/mês', en: '/month' }, features: [{ pt: 'Devocional diário', en: 'Daily devotional' }, { pt: 'Versículos', en: 'Bible verses' }, { pt: 'Orações básicas', en: 'Basic prayers' }] },
      { name: { pt: 'Abençoado', en: 'Blessed' }, price: '1.500 Kz', period: { pt: '/mês', en: '/month' }, highlighted: true, features: [{ pt: 'Tudo do Gratuito', en: 'Everything in Free' }, { pt: 'Estudos bíblicos', en: 'Bible studies' }, { pt: 'Sem anúncios', en: 'Ad-free' }, { pt: 'Conteúdo offline', en: 'Offline content' }] },
      { name: { pt: 'Anual', en: 'Annual' }, price: '12.000 Kz', period: { pt: '/ano', en: '/year' }, features: [{ pt: 'Tudo do Abençoado', en: 'Everything in Blessed' }, { pt: 'Economia de 33%', en: '33% savings' }, { pt: 'Planos de leitura', en: 'Reading plans' }] },
    ],
    testimonials: [
      { name: 'Pastor João', role: { pt: 'Líder Religioso', en: 'Religious Leader' }, text: { pt: 'Uma ferramenta poderosa para fortalecer a fé da nossa congregação.', en: 'A powerful tool to strengthen our congregation\'s faith.' }, rating: 5 },
      { name: 'Ruth A.', role: { pt: 'Professora', en: 'Teacher' }, text: { pt: 'Uso todos os dias de manhã. Transforma o meu dia!', en: 'I use it every morning. It transforms my day!' }, rating: 5 },
      { name: 'Samuel K.', role: { pt: 'Jovem Cristão', en: 'Young Christian' }, text: { pt: 'Finalmente um app devocional em português feito para nós.', en: 'Finally a devotional app in Portuguese made for us.' }, rating: 4 },
    ],
  },
  {
    slug: 'ruralpro',
    name: 'RuralPro',
    logo: ruralproLogo,
    tagline: {
      pt: 'Gestão agrícola inteligente',
      en: 'Smart agricultural management',
    },
    description: {
      pt: 'Gerencie sua produção agrícola, controle rebanhos, acompanhe clima e otimize seus resultados com tecnologia feita para o campo angolano.',
      en: 'Manage your agricultural production, control herds, track weather and optimize results with technology made for Angolan farms.',
    },
    screenshot: screenshotRuralPro,
    colorFrom: 'from-green-500',
    colorTo: 'to-emerald-600',
    textColor: 'text-green-600',
    playStoreUrl: '#',
    appStoreUrl: '#',
    features: [
      { icon: 'Sprout', title: { pt: 'Gestão de Culturas', en: 'Crop Management' }, description: { pt: 'Registe plantações, ciclos e colheitas.', en: 'Register plantations, cycles and harvests.' } },
      { icon: 'CloudSun', title: { pt: 'Previsão do Tempo', en: 'Weather Forecast' }, description: { pt: 'Dados meteorológicos para sua região.', en: 'Weather data for your region.' } },
      { icon: 'Tractor', title: { pt: 'Controle de Rebanho', en: 'Herd Control' }, description: { pt: 'Gestão completa de gado e animais.', en: 'Complete livestock management.' } },
      { icon: 'BarChart3', title: { pt: 'Relatórios Financeiros', en: 'Financial Reports' }, description: { pt: 'Acompanhe lucros e investimentos.', en: 'Track profits and investments.' } },
    ],
    plans: [
      { name: { pt: 'Básico', en: 'Basic' }, price: '0 Kz', period: { pt: '/mês', en: '/month' }, features: [{ pt: 'Até 5 hectares', en: 'Up to 5 hectares' }, { pt: 'Registro de culturas', en: 'Crop registration' }, { pt: 'Previsão do tempo', en: 'Weather forecast' }] },
      { name: { pt: 'Produtor', en: 'Producer' }, price: '5.000 Kz', period: { pt: '/mês', en: '/month' }, highlighted: true, features: [{ pt: 'Hectares ilimitados', en: 'Unlimited hectares' }, { pt: 'Gestão de rebanho', en: 'Herd management' }, { pt: 'Relatórios avançados', en: 'Advanced reports' }, { pt: 'Suporte prioritário', en: 'Priority support' }] },
      { name: { pt: 'Cooperativa', en: 'Cooperative' }, price: '25.000 Kz', period: { pt: '/mês', en: '/month' }, features: [{ pt: 'Múltiplas fazendas', en: 'Multiple farms' }, { pt: 'Gestão de equipe', en: 'Team management' }, { pt: 'Exportação de dados', en: 'Data export' }, { pt: 'API integração', en: 'API integration' }] },
    ],
    testimonials: [
      { name: 'António F.', role: { pt: 'Agricultor', en: 'Farmer' }, text: { pt: 'Revolucionou a gestão da minha fazenda. Agora tudo é organizado.', en: 'Revolutionized my farm management. Now everything is organized.' }, rating: 5 },
      { name: 'Empresa AgroBem', role: { pt: 'Cooperativa', en: 'Cooperative' }, text: { pt: 'Usamos para gerir 200 hectares. Excelente ferramenta.', en: 'We use it to manage 200 hectares. Excellent tool.' }, rating: 5 },
      { name: 'Joana M.', role: { pt: 'Produtora Rural', en: 'Rural Producer' }, text: { pt: 'O controle de rebanho mudou completamente minha produtividade.', en: 'Herd control completely changed my productivity.' }, rating: 4 },
    ],
  },
  {
    slug: 'metafit-pro',
    name: 'Metafit Pro',
    logo: metafitProLogo,
    tagline: {
      pt: 'Treinos profissionais no seu bolso',
      en: 'Professional workouts in your pocket',
    },
    description: {
      pt: 'Treinos personalizados, acompanhamento de progresso e planos de fitness criados por profissionais para transformar o seu corpo.',
      en: 'Personalized workouts, progress tracking and fitness plans created by professionals to transform your body.',
    },
    screenshot: screenshotMetafitPro,
    colorFrom: 'from-blue-600',
    colorTo: 'to-indigo-700',
    textColor: 'text-blue-600',
    playStoreUrl: '#',
    appStoreUrl: '#',
    features: [
      { icon: 'Dumbbell', title: { pt: 'Treinos Guiados', en: 'Guided Workouts' }, description: { pt: 'Vídeos e instruções passo a passo.', en: 'Videos and step-by-step instructions.' } },
      { icon: 'TrendingUp', title: { pt: 'Progresso Visual', en: 'Visual Progress' }, description: { pt: 'Gráficos e fotos de evolução.', en: 'Charts and progress photos.' } },
      { icon: 'Calendar', title: { pt: 'Planos Semanais', en: 'Weekly Plans' }, description: { pt: 'Rotinas organizadas por objectivo.', en: 'Routines organized by goal.' } },
      { icon: 'Timer', title: { pt: 'Cronómetro', en: 'Timer' }, description: { pt: 'Temporizador inteligente para séries e descanso.', en: 'Smart timer for sets and rest.' } },
    ],
    plans: [
      { name: { pt: 'Gratuito', en: 'Free' }, price: '0 Kz', period: { pt: '/mês', en: '/month' }, features: [{ pt: 'Treinos básicos', en: 'Basic workouts' }, { pt: 'Cronómetro', en: 'Timer' }, { pt: '5 exercícios/dia', en: '5 exercises/day' }] },
      { name: { pt: 'Pro', en: 'Pro' }, price: '3.000 Kz', period: { pt: '/mês', en: '/month' }, highlighted: true, features: [{ pt: 'Treinos ilimitados', en: 'Unlimited workouts' }, { pt: 'Planos personalizados', en: 'Custom plans' }, { pt: 'Acompanhamento', en: 'Progress tracking' }, { pt: 'Sem anúncios', en: 'Ad-free' }] },
      { name: { pt: 'Anual', en: 'Annual' }, price: '25.000 Kz', period: { pt: '/ano', en: '/year' }, features: [{ pt: 'Tudo do Pro', en: 'Everything in Pro' }, { pt: 'Economia de 30%', en: '30% savings' }, { pt: 'Consulta fitness', en: 'Fitness consult' }] },
    ],
    testimonials: [
      { name: 'Pedro L.', role: { pt: 'Personal Trainer', en: 'Personal Trainer' }, text: { pt: 'Uso para gerir os treinos dos meus clientes. Fantástico!', en: 'I use it to manage my clients\' workouts. Fantastic!' }, rating: 5 },
      { name: 'Beatriz C.', role: { pt: 'Atleta Amadora', en: 'Amateur Athlete' }, text: { pt: 'Em 6 meses mudei completamente meu corpo com o Metafit Pro.', en: 'In 6 months I completely changed my body with Metafit Pro.' }, rating: 5 },
      { name: 'David R.', role: { pt: 'Empresário', en: 'Entrepreneur' }, text: { pt: 'Mesmo sem tempo, consigo treinar em casa com os planos do app.', en: 'Even without time, I can train at home with the app plans.' }, rating: 4 },
    ],
  },
  {
    slug: 'empregaja',
    name: 'EmpregaJá',
    logo: empregajaLogo,
    tagline: {
      pt: 'O emprego certo para si',
      en: 'The right job for you',
    },
    description: {
      pt: 'Encontre oportunidades de emprego, candidate-se directamente e conecte-se com empresas em toda Angola. A maior plataforma de emprego digital do país.',
      en: 'Find job opportunities, apply directly and connect with companies across Angola. The largest digital employment platform in the country.',
    },
    screenshot: screenshotEmpregaja,
    colorFrom: 'from-amber-500',
    colorTo: 'to-orange-600',
    textColor: 'text-amber-600',
    playStoreUrl: '#',
    appStoreUrl: '#',
    features: [
      { icon: 'Search', title: { pt: 'Busca Inteligente', en: 'Smart Search' }, description: { pt: 'Encontre vagas por área, localização e salário.', en: 'Find jobs by area, location and salary.' } },
      { icon: 'FileText', title: { pt: 'Currículo Digital', en: 'Digital Resume' }, description: { pt: 'Crie seu currículo profissional no app.', en: 'Create your professional resume in the app.' } },
      { icon: 'Bell', title: { pt: 'Alertas de Vagas', en: 'Job Alerts' }, description: { pt: 'Receba notificações de novas oportunidades.', en: 'Get notifications of new opportunities.' } },
      { icon: 'Building2', title: { pt: 'Perfil Empresarial', en: 'Company Profile' }, description: { pt: 'Empresas publicam e gerem vagas facilmente.', en: 'Companies post and manage jobs easily.' } },
    ],
    plans: [
      { name: { pt: 'Candidato', en: 'Candidate' }, price: '0 Kz', period: { pt: 'Sempre grátis', en: 'Always free' }, features: [{ pt: 'Buscar vagas', en: 'Search jobs' }, { pt: 'Candidaturas ilimitadas', en: 'Unlimited applications' }, { pt: 'Currículo digital', en: 'Digital resume' }] },
      { name: { pt: 'Empresa Básico', en: 'Basic Company' }, price: '15.000 Kz', period: { pt: '/mês', en: '/month' }, highlighted: true, features: [{ pt: 'Até 10 vagas/mês', en: 'Up to 10 jobs/month' }, { pt: 'Painel de candidatos', en: 'Candidate dashboard' }, { pt: 'Filtros avançados', en: 'Advanced filters' }, { pt: 'Suporte dedicado', en: 'Dedicated support' }] },
      { name: { pt: 'Empresa Premium', en: 'Premium Company' }, price: '50.000 Kz', period: { pt: '/mês', en: '/month' }, features: [{ pt: 'Vagas ilimitadas', en: 'Unlimited jobs' }, { pt: 'Destaque nas buscas', en: 'Search highlight' }, { pt: 'API integração', en: 'API integration' }, { pt: 'Relatórios de RH', en: 'HR reports' }] },
    ],
    testimonials: [
      { name: 'Fernanda A.', role: { pt: 'Recém-Formada', en: 'Recent Graduate' }, text: { pt: 'Encontrei meu primeiro emprego em 2 semanas pelo EmpregaJá!', en: 'I found my first job in 2 weeks through EmpregaJá!' }, rating: 5 },
      { name: 'Empresa TechAngola', role: { pt: 'Recrutador', en: 'Recruiter' }, text: { pt: 'A melhor plataforma para encontrar talentos em Angola.', en: 'The best platform to find talent in Angola.' }, rating: 5 },
      { name: 'Manuel G.', role: { pt: 'Engenheiro', en: 'Engineer' }, text: { pt: 'Interface simples e vagas reais. Recomendo a todos.', en: 'Simple interface and real jobs. I recommend it to everyone.' }, rating: 4 },
    ],
  },
];

export const getAppBySlug = (slug: string) => appsData.find(a => a.slug === slug);
