import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Companies from '@/components/Companies';
import Process from '@/components/Process';
import Pricing from '@/components/Pricing';
import About from '@/components/About';
import TechStack from '@/components/TechStack';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-[#f7f7f3]">
      <Header />
      <main>
        <Hero />
        <Services />
        <Companies />
        <Process />
        <Pricing />
        <About />
        <TechStack />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
