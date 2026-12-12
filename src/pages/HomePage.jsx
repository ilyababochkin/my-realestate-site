import Hero from '../components/Hero';
import Features from '../components/Features';
import Calculator from '../components/Calculator';
import Pricing from '../components/Pricing';
import ServiceOffer from '../components/ServiceOffer'; // <-- НОВЫЙ ИМПОРТ
import FAQ from '../components/FAQ';

const HomePage = () => {
  return (
    <>
      <Hero />
      <Features />
      <Calculator />
      <Pricing />
      
      {/* БЛОК СЕРВИСА (Заменяет старый баннер) */}
      <ServiceOffer />

      <FAQ />
    </>
  );
};

export default HomePage;