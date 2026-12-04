import screenshotMetafitNutri from '@/assets/screenshot-metafit-nutri.jpg';
import screenshotShekinah from '@/assets/screenshot-shekinah.jpg';
import screenshotRuralPro from '@/assets/screenshot-ruralpro.jpg';
import screenshotMetafitPro from '@/assets/screenshot-metafit-pro.jpg';
import screenshotEmpregaja from '@/assets/screenshot-empregaja.jpg';
import screenshotBibleMaster from '@/assets/screenshot-bible-master.jpg';
import screenshotD3cide4Me from '@/assets/screenshot-d3cide4me.jpg';
import screenshotBrainlytics from '@/assets/screenshot-brainlytics.jpg';
import screenshotLegotaxi from '@/assets/screenshot-legotaxi.svg';

import metafitNutriLogo from '@/assets/metafit-nutri-logo.png';
import shekinahLogo from '@/assets/shekinah-logo.png';
import ruralproLogo from '@/assets/ruralpro-logo.png';
import metafitProLogo from '@/assets/metafit-pro-logo.png';
import empregajaLogo from '@/assets/empregaja-logo.png';
import bibleMasterLogo from '@/assets/bible-master-logo.png';
import d3cide4meLogo from '@/assets/d3cide4me-logo.png';
import brainlyticsLogo from '@/assets/brainlytics-logo.png';
import legotaxiLogo from '@/assets/legotaxi-logo.svg';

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
  /** Link da versão web do app hospedada na Vercel (botão Google Play). */
  webAppUrl?: string;
  playStoreComingSoon?: boolean;
  missionStatement?: { pt: string; en: string };
  paidPrice?: string;
  features: AppFeature[];
  plans: AppPlan[];
  testimonials: AppTestimonial[];
}

export const appsData: AppSalesData[] = [
  {
    slug: 'bible-master-global',
    webAppUrl: 'https://bibliemaster.vercel.app',
    name: 'Bible Master Global',
    logo: bibleMasterLogo,
    tagline: {
      pt: 'Domine a Palavra de Deus',
      en: 'Master the Word of God',
    },
    description: {
      pt: 'Estude a Bíblia de forma interactiva com quizzes, planos de leitura e ferramentas de estudo cristão. Cada compra apoia projectos cristãos em Angola e África.',
      en: 'Study the Bible interactively with quizzes, reading plans and Christian study tools. Every purchase supports Christian projects in Angola and Africa.',
    },
    screenshot: screenshotBibleMaster,
    colorFrom: 'from-amber-600',
    colorTo: 'to-blue-900',
    textColor: 'text-amber-600',
    playStoreUrl: '#',
    appStoreUrl: 'https://apps.apple.com/app/id6758952421',
    playStoreComingSoon: true,
    paidPrice: '$1.99',
    missionStatement: {
      pt: '100% do valor arrecadado através de compras na Apple Store é investido na totalidade para projectos cristãos em Angola e África. Ao adquirir este app, está a contribuir directamente para a expansão do evangelho e o desenvolvimento de comunidades cristãs no continente africano.',
      en: '100% of all revenue generated through Apple Store purchases is fully invested in Christian projects in Angola and Africa. By purchasing this app, you are directly contributing to the expansion of the gospel and the development of Christian communities across the African continent.',
    },
    features: [
      { icon: 'BookOpen', title: { pt: 'Quizzes Bíblicos', en: 'Bible Quizzes' }, description: { pt: 'Teste o seu conhecimento bíblico com centenas de perguntas.', en: 'Test your Bible knowledge with hundreds of questions.' } },
      { icon: 'GraduationCap', title: { pt: 'Planos de Estudo', en: 'Study Plans' }, description: { pt: 'Planos estruturados para aprofundar o estudo bíblico.', en: 'Structured plans to deepen Bible study.' } },
      { icon: 'Globe', title: { pt: 'Múltiplos Idiomas', en: 'Multiple Languages' }, description: { pt: 'Disponível em português, inglês e francês.', en: 'Available in Portuguese, English and French.' } },
      { icon: 'Heart', title: { pt: 'Missão Social', en: 'Social Mission' }, description: { pt: 'Cada compra financia projectos cristãos em África.', en: 'Every purchase funds Christian projects in Africa.' } },
    ],
    plans: [
      { name: { pt: 'App Completo', en: 'Full App' }, price: '$1.99', period: { pt: 'pagamento único', en: 'one-time payment' }, highlighted: true, features: [{ pt: 'Acesso completo ao app', en: 'Full app access' }, { pt: 'Todos os quizzes', en: 'All quizzes' }, { pt: 'Planos de estudo', en: 'Study plans' }, { pt: '100% para projectos cristãos', en: '100% to Christian projects' }] },
    ],
    testimonials: [
      { name: 'Pastor David', role: { pt: 'Líder Eclesiástico', en: 'Church Leader' }, text: { pt: 'Uma ferramenta extraordinária para ensinar a Palavra. E o melhor: cada compra ajuda projectos cristãos em África!', en: 'An extraordinary tool for teaching the Word. And the best part: every purchase helps Christian projects in Africa!' }, rating: 5 },
      { name: 'Grace M.', role: { pt: 'Missionária', en: 'Missionary' }, text: { pt: 'Uso nas nossas missões em Angola. Os quizzes tornam o estudo bíblico divertido e acessível.', en: 'I use it in our missions in Angola. Quizzes make Bible study fun and accessible.' }, rating: 5 },
      { name: 'John K.', role: { pt: 'Estudante de Teologia', en: 'Theology Student' }, text: { pt: 'O melhor investimento que fiz. $1.99 que mudam vidas em África.', en: 'The best investment I made. $1.99 that changes lives in Africa.' }, rating: 5 },
    ],
  },
  {
    slug: 'metafit-nutri',
    webAppUrl: 'https://metafitnutri.vercel.app',
    name: 'MetaFit Nutri',
    logo: metafitNutriLogo,
    tagline: {
      pt: 'A sua nutrição inteligente',
      en: 'Your smart nutrition',
    },
    description: {
      pt: 'Acompanhe sua alimentação, conte calorias e alcance seus objectivos nutricionais com o MetaFit Nutri. O app mais completo de nutrição em Angola.',
      en: 'Track your diet, count calories and reach your nutritional goals with MetaFit Nutri. The most complete nutrition app in Angola.',
    },
    screenshot: screenshotMetafitNutri,
    colorFrom: 'from-sky-500',
    colorTo: 'to-cyan-500',
    textColor: 'text-sky-600',
    playStoreUrl: '#',
    appStoreUrl: 'https://apps.apple.com/app/id6756487211',
    playStoreComingSoon: true,
    features: [
      { icon: 'Apple', title: { pt: 'Contador de Calorias', en: 'Calorie Counter' }, description: { pt: 'Registe refeições e acompanhe sua ingestão calórica diária.', en: 'Log meals and track your daily calorie intake.' } },
      { icon: 'ChartLine', title: { pt: 'Planos Alimentares', en: 'Meal Plans' }, description: { pt: 'Planos personalizados criados por nutricionistas.', en: 'Personalized plans created by nutritionists.' } },
      { icon: 'Bell', title: { pt: 'Lembretes', en: 'Reminders' }, description: { pt: 'Notificações para refeições e hidratação.', en: 'Notifications for meals and hydration.' } },
      { icon: 'Target', title: { pt: 'Metas Personalizadas', en: 'Custom Goals' }, description: { pt: 'Defina objectivos de peso, macros e nutrientes.', en: 'Set weight, macro and nutrient goals.' } },
    ],
    plans: [
      { name: { pt: 'Gratuito', en: 'Free' }, price: '0 Kz', period: { pt: '/mês', en: '/month' }, features: [{ pt: 'Registro de refeições', en: 'Meal logging' }, { pt: 'Contador básico', en: 'Basic counter' }, { pt: 'Receitas limitadas', en: 'Limited recipes' }] },
      { name: { pt: 'Premium', en: 'Premium' }, price: '2.500 Kz', period: { pt: '/mês', en: '/month' }, highlighted: true, features: [{ pt: 'Tudo do Gratuito', en: 'Everything in Free' }, { pt: 'Planos personalizados', en: 'Custom plans' }, { pt: 'Consulta com nutricionista', en: 'Nutritionist consult' }, { pt: 'Sem anúncios', en: 'Ad-free' }] },
      { name: { pt: 'Anual', en: 'Annual' }, price: '20.000 Kz', period: { pt: '/ano', en: '/year' }, features: [{ pt: 'Tudo do Premium', en: 'Everything in Premium' }, { pt: 'Economia de 40%', en: '40% savings' }, { pt: 'Acesso antecipado', en: 'Early access' }] },
    ],
    testimonials: [
      { name: 'Ana M.', role: { pt: 'Estudante', en: 'Student' }, text: { pt: 'Perdi 8kg em 3 meses usando o MetaFit Nutri. Muito fácil de usar!', en: 'I lost 8kg in 3 months using MetaFit Nutri. Very easy to use!' }, rating: 5 },
      { name: 'Carlos S.', role: { pt: 'Atleta', en: 'Athlete' }, text: { pt: 'Excelente para controlar macros e nutrientes antes das competições.', en: 'Excellent for tracking macros before competitions.' }, rating: 5 },
      { name: 'Maria J.', role: { pt: 'Mãe', en: 'Mother' }, text: { pt: 'Agora consigo planear refeições saudáveis para toda a família.', en: 'Now I can plan healthy meals for the whole family.' }, rating: 4 },
    ],
  },
  {
    slug: 'deus-vivo-shekinah',
    webAppUrl: 'https://shekinah.vercel.app',
    name: 'Igreja Deus Vivo Shekinah',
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
    appStoreUrl: 'https://apps.apple.com/app/id6757099281',
    playStoreComingSoon: true,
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
    webAppUrl: 'https://ruralpro.vercel.app',
    name: 'Rural Pro',
    logo: ruralproLogo,
    tagline: {
      pt: 'Gestão agrícola inteligente',
      en: 'Tools for modern farmers',
    },
    description: {
      pt: 'Gerencie sua produção agrícola, controle rebanhos, acompanhe clima e optimize seus resultados com tecnologia feita para o campo angolano.',
      en: 'Manage your agricultural production, control herds, track weather and optimize results with technology made for modern farmers.',
    },
    screenshot: screenshotRuralPro,
    colorFrom: 'from-green-500',
    colorTo: 'to-emerald-600',
    textColor: 'text-green-600',
    playStoreUrl: '#',
    appStoreUrl: 'https://apps.apple.com/app/id6758389758',
    playStoreComingSoon: true,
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
    slug: 'd3cide-4-me',
    webAppUrl: 'https://d3cide4me.vercel.app',
    name: 'D3cide 4 Me',
    logo: d3cide4meLogo,
    tagline: {
      pt: 'Tome decisões rápidas e divertidas',
      en: 'Make quick and fun decisions',
    },
    description: {
      pt: 'Não consegue decidir? Deixe o D3cide 4 Me ajudar! Roleta de decisões, lista de prós e contras, escolha aleatória e muito mais para acabar com a indecisão.',
      en: "Can't decide? Let D3cide 4 Me help! Decision wheel, pros and cons list, random picker and more to end indecision.",
    },
    screenshot: screenshotD3cide4Me,
    colorFrom: 'from-teal-500',
    colorTo: 'to-rose-500',
    textColor: 'text-teal-600',
    playStoreUrl: '#',
    appStoreUrl: 'https://apps.apple.com/app/id6759561595',
    playStoreComingSoon: true,
    features: [
      { icon: 'Dices', title: { pt: 'Roleta de Decisão', en: 'Decision Wheel' }, description: { pt: 'Gire a roleta e deixe o destino escolher por si.', en: 'Spin the wheel and let fate decide for you.' } },
      { icon: 'ListChecks', title: { pt: 'Prós e Contras', en: 'Pros & Cons' }, description: { pt: 'Organize seus argumentos visualmente.', en: 'Organize your arguments visually.' } },
      { icon: 'Shuffle', title: { pt: 'Escolha Aleatória', en: 'Random Picker' }, description: { pt: 'Adicione opções e deixe o app escolher.', en: 'Add options and let the app choose.' } },
      { icon: 'Zap', title: { pt: 'Decisão Rápida', en: 'Quick Decision' }, description: { pt: 'Sim ou Não com um toque — simples e eficaz.', en: 'Yes or No with one tap — simple and effective.' } },
    ],
    plans: [
      { name: { pt: 'Gratuito', en: 'Free' }, price: '0 Kz', period: { pt: 'Para sempre', en: 'Forever' }, highlighted: true, features: [{ pt: 'Roleta de decisão', en: 'Decision wheel' }, { pt: 'Prós e contras', en: 'Pros & cons' }, { pt: 'Escolha aleatória', en: 'Random picker' }, { pt: 'Sem anúncios', en: 'Ad-free' }] },
    ],
    testimonials: [
      { name: 'Tiago R.', role: { pt: 'Estudante', en: 'Student' }, text: { pt: 'Uso todos os dias para decidir onde almoçar. Simples e divertido!', en: 'I use it daily to decide where to eat. Simple and fun!' }, rating: 5 },
      { name: 'Sofia L.', role: { pt: 'Designer', en: 'Designer' }, text: { pt: 'Perfeito para quando tenho muitas opções e não consigo escolher.', en: 'Perfect for when I have too many options and can\'t choose.' }, rating: 4 },
      { name: 'Marco A.', role: { pt: 'Programador', en: 'Developer' }, text: { pt: 'A roleta é viciante! Agora todas as decisões do grupo passam pelo app.', en: 'The wheel is addictive! Now all group decisions go through the app.' }, rating: 5 },
    ],
  },
  {
    slug: 'brainlytics',
    webAppUrl: 'https://brainlytics-beryl.vercel.app',
    name: 'Brainlytics',
    logo: brainlyticsLogo,
    tagline: {
      pt: 'Treine o seu cérebro todos os dias',
      en: 'Train your brain every day',
    },
    description: {
      pt: 'Jogos cognitivos, exercícios de memória, desafios de lógica e análises de desempenho cerebral para manter a sua mente afiada.',
      en: 'Cognitive games, memory exercises, logic challenges and brain performance analytics to keep your mind sharp.',
    },
    screenshot: screenshotBrainlytics,
    colorFrom: 'from-violet-700',
    colorTo: 'to-purple-900',
    textColor: 'text-violet-600',
    playStoreUrl: '#',
    appStoreUrl: 'https://apps.apple.com/app/id6760119143',
    playStoreComingSoon: true,
    features: [
      { icon: 'Brain', title: { pt: 'Jogos Cognitivos', en: 'Cognitive Games' }, description: { pt: 'Desafios diários para estimular diferentes áreas do cérebro.', en: 'Daily challenges to stimulate different brain areas.' } },
      { icon: 'BarChart3', title: { pt: 'Análise de Desempenho', en: 'Performance Analytics' }, description: { pt: 'Gráficos detalhados do seu progresso mental.', en: 'Detailed charts of your mental progress.' } },
      { icon: 'Lightbulb', title: { pt: 'Exercícios de Memória', en: 'Memory Exercises' }, description: { pt: 'Treine a memória de curto e longo prazo.', en: 'Train short and long-term memory.' } },
      { icon: 'Trophy', title: { pt: 'Rankings Globais', en: 'Global Rankings' }, description: { pt: 'Compita com jogadores de todo o mundo.', en: 'Compete with players from around the world.' } },
    ],
    plans: [
      { name: { pt: 'Gratuito', en: 'Free' }, price: '0 Kz', period: { pt: '/mês', en: '/month' }, features: [{ pt: '3 jogos por dia', en: '3 games per day' }, { pt: 'Estatísticas básicas', en: 'Basic stats' }, { pt: 'Ranking semanal', en: 'Weekly ranking' }] },
      { name: { pt: 'Pro', en: 'Pro' }, price: '1.500 Kz', period: { pt: '/mês', en: '/month' }, highlighted: true, features: [{ pt: 'Jogos ilimitados', en: 'Unlimited games' }, { pt: 'Análise avançada', en: 'Advanced analytics' }, { pt: 'Treino personalizado', en: 'Personalized training' }, { pt: 'Sem anúncios', en: 'Ad-free' }] },
      { name: { pt: 'Anual', en: 'Annual' }, price: '12.000 Kz', period: { pt: '/ano', en: '/year' }, features: [{ pt: 'Tudo do Pro', en: 'Everything in Pro' }, { pt: 'Economia de 33%', en: '33% savings' }, { pt: 'Desafios exclusivos', en: 'Exclusive challenges' }] },
    ],
    testimonials: [
      { name: 'Dr. Paulo S.', role: { pt: 'Neurocientista', en: 'Neuroscientist' }, text: { pt: 'Jogos baseados em ciência cognitiva real. Recomendo aos meus pacientes.', en: 'Games based on real cognitive science. I recommend it to my patients.' }, rating: 5 },
      { name: 'Luísa F.', role: { pt: 'Professora', en: 'Teacher' }, text: { pt: 'Os meus alunos adoram! Melhorou a concentração de toda a turma.', en: 'My students love it! It improved the whole class concentration.' }, rating: 5 },
      { name: 'Ricardo M.', role: { pt: 'Gamer', en: 'Gamer' }, text: { pt: 'Viciante! Os rankings globais motivam-me a jogar todos os dias.', en: 'Addictive! The global rankings motivate me to play every day.' }, rating: 4 },
    ],
  },
  {
    slug: 'metafit-pro',
    webAppUrl: 'https://metafitpro.vercel.app',
    name: 'MetaFit Pro',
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
    playStoreComingSoon: true,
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
      { name: 'Beatriz C.', role: { pt: 'Atleta Amadora', en: 'Amateur Athlete' }, text: { pt: 'Em 6 meses mudei completamente meu corpo com o MetaFit Pro.', en: 'In 6 months I completely changed my body with MetaFit Pro.' }, rating: 5 },
      { name: 'David R.', role: { pt: 'Empresário', en: 'Entrepreneur' }, text: { pt: 'Mesmo sem tempo, consigo treinar em casa com os planos do app.', en: 'Even without time, I can train at home with the app plans.' }, rating: 4 },
    ],
  },
  {
    slug: 'empregaja',
    webAppUrl: 'https://empregaja.vercel.app',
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
    playStoreComingSoon: true,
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
  {
    slug: 'legotaxi',
    name: 'LegoTaxi',
    logo: legotaxiLogo,
    webAppUrl: 'https://legotaxi.vercel.app',
    tagline: {
      pt: 'O seu taxi, a um toque',
      en: 'Your ride, one tap away',
    },
    description: {
      pt: 'Peça um taxi em segundos, acompanhe o motorista em tempo real e pague com segurança. Mobilidade simples, feita para Angola.',
      en: 'Request a ride in seconds, track your driver in real time and pay securely. Simple mobility, built for Angola.',
    },
    screenshot: screenshotLegotaxi,
    colorFrom: 'from-amber-500',
    colorTo: 'to-slate-900',
    textColor: 'text-amber-600',
    playStoreUrl: '#',
    appStoreUrl: '#',
    playStoreComingSoon: true,
    features: [
      { icon: 'MapPin', title: { pt: 'Pedido com GPS', en: 'GPS-based request' }, description: { pt: 'O app encontra a sua localização automaticamente.', en: 'The app finds your location automatically.' } },
      { icon: 'Car', title: { pt: 'Motoristas verificados', en: 'Verified drivers' }, description: { pt: 'Viaje com segurança com motoristas confirmados.', en: 'Travel safely with verified drivers.' } },
      { icon: 'Navigation', title: { pt: 'Acompanhamento em tempo real', en: 'Real-time tracking' }, description: { pt: 'Veja onde está o seu taxi a qualquer momento.', en: 'See where your ride is at any moment.' } },
      { icon: 'Wallet', title: { pt: 'Pagamento seguro', en: 'Secure payment' }, description: { pt: 'Pague na app com métodos seguros e transparentes.', en: 'Pay in-app with secure, transparent methods.' } },
    ],
    plans: [
      { name: { pt: 'Passageiro', en: 'Passenger' }, price: '0 Kz', period: { pt: 'Sempre grátis', en: 'Always free' }, highlighted: true, features: [{ pt: 'Pedir taxi', en: 'Request a ride' }, { pt: 'Acompanhar motorista', en: 'Track your driver' }, { pt: 'Pagamento seguro', en: 'Secure payment' }] },
      { name: { pt: 'Motorista Parceiro', en: 'Partner Driver' }, price: 'Grátis', period: { pt: 'Para aderir', en: 'To join' }, features: [{ pt: 'Receber pedidos', en: 'Receive ride requests' }, { pt: 'Ganhos transparentes', en: 'Transparent earnings' }, { pt: 'Suporte dedicado', en: 'Dedicated support' }] },
    ],
    testimonials: [
      { name: 'Joana P.', role: { pt: 'Passageira', en: 'Passenger' }, text: { pt: 'Finalmente um taxi app simples e rápido em Angola!', en: 'Finally a simple, fast taxi app in Angola!' }, rating: 5 },
      { name: 'Miguel A.', role: { pt: 'Motorista', en: 'Driver' }, text: { pt: 'Os pedidos chegam rápido e os ganhos são claros.', en: 'Requests come quickly and earnings are clear.' }, rating: 5 },
      { name: 'Ana R.', role: { pt: 'Utilizadora', en: 'User' }, text: { pt: 'Acompanho o motorista no mapa. Muito tranquilo.', en: 'I track the driver on the map. Very reassuring.' }, rating: 4 },
    ],
  },
];

export const getAppBySlug = (slug: string) => appsData.find(a => a.slug === slug);
