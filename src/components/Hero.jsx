import houseTankImg from '../assets/house-tank.jpg'; 

const Hero = () => {
  const scrollToCalculator = () => {
    const calculatorSection = document.getElementById('calculator');
    if (calculatorSection) {
      calculatorSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative py-10 md:py-24 px-4 bg-[#e0f2fe] text-[#0a1e3f] overflow-hidden">
      {/* ИЗМЕНЕНИЕ ЗДЕСЬ: items-center заменено на md:items-start, 
          чтобы правая колонка прижималась к верху на десктопе */}
      <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-16 items-center md:items-start">
        
        {/* ЛЕВАЯ КОЛОНКА: ТЕКСТ И КНОПКА */}
        <div className="text-center md:text-left z-20">
          <h1 className="text-[38px] sm:text-5xl md:text-6xl lg:text-[70px] font-black uppercase leading-[1.1] mb-4 md:mb-6 text-[#0a1e3f]">
            Автономная<br/>
            <span className="text-[#0ea5e9]">газификация</span><br/>
            частного дома
          </h1>
          <p className="text-lg md:text-xl text-[#0a1e3f] mb-6 md:mb-8 font-bold">
            ГАЗ ПОД КЛЮЧ ОТ 120 000 ₽ — ВСЁ ВКЛЮЧЕНО!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mb-8 text-[#0a1e3f] font-semibold text-left">
            <div className="flex items-center gap-3">
              <span className="text-[#0ea5e9] text-2xl md:text-3xl font-black leading-none">✓</span>
              <span className="text-base md:text-lg leading-snug">без предоплаты</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[#0ea5e9] text-2xl md:text-3xl font-black leading-none">✓</span>
              <span className="text-base md:text-lg leading-snug">установка за 1 день</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[#0ea5e9] text-2xl md:text-3xl font-black leading-none">✓</span>
              <span className="text-base md:text-lg leading-snug">полный пакет документов</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[#0ea5e9] text-2xl md:text-3xl font-black leading-none">✓</span>
              <span className="text-base md:text-lg leading-snug">гарантия 10 лет</span>
            </div>
          </div>

          <button
            onClick={scrollToCalculator}
            className="w-full sm:w-auto bg-[#0ea5e9] text-white px-6 md:px-10 py-4 md:py-5 font-black uppercase tracking-wider text-base md:text-xl hover:bg-[#0a1e3f] transition-colors shadow-[6px_6px_0_0_#0a1e3f] md:shadow-[8px_8px_0_0_#0a1e3f]"
          >
            Рассчитать стоимость
          </button>
        </div>

        {/* ПРАВАЯ КОЛОНКА: ЧИСТАЯ КАРТИНКА */}
        {/* ИЗМЕНЕНИЕ ЗДЕСЬ: добавлен md:mt-4, чтобы картинка начала выравниваться 
            не с самой верхней точки букв, а с их середины/базовой линии */}
        <div className="relative w-full mt-12 md:mt-4 flex justify-center z-20">
          <div className="relative w-full max-w-[600px] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(10,30,63,0.3)] border-4 border-white bg-white">
            <img
              src={houseTankImg}
              alt="Дом с газгольдером"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;