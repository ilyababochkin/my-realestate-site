import { FaCheck } from 'react-icons/fa';

const Pricing = () => {
  const scrollToCalculator = () => {
    const calculatorSection = document.getElementById('calculator');
    if (calculatorSection) {
      calculatorSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSystemSelect = (systemTitle) => {
    // Сохраняем выбранную систему, чтобы она ушла в письмо
    sessionStorage.setItem('selectedSystemCard', systemTitle);
    
    const calculatorSection = document.getElementById('calculator');
    if (calculatorSection) {
      calculatorSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Обновленный массив с 5 системами
  const systems = [
    {
      id: 'basic',
      title: 'Базовая',
      price: 'от 120 000 ₽',
      description: 'Стартовое решение для газификации частного дома.',
      features: [
        'Газгольдер 1200 л',
        'Монтаж и подключение',
        'Полный пакет документов',
        'Гарантия 10 лет'
      ],
      isHighlighted: true,
      buttonText: 'Уточнить комплектацию'
    },
    {
      id: 'standard',
      title: 'Стандарт',
      price: 'Цена по запросу', // <--- ВПИШИТЕ ЦЕНУ ЗДЕСЬ
      description: 'Оптимальное решение для небольших загородных домов.',
      features: [
        'Газгольдер 2200 л',
        'Земляные работы и монтаж',
        'Пусконаладка',
        'Полный пакет документов'
      ],
      isHighlighted: false,
      buttonText: 'Выбрать систему'
    },
    {
      id: 'optima',
      title: 'Оптима',
      price: '325 000 ₽',
      description: 'Надежная система для комфортного проживания круглый год.',
      features: [
        'Газгольдер 3100 л',
        'Земляные работы и монтаж',
        'Пусконаладка',
        'Полный пакет документов'
      ],
      isHighlighted: false,
      buttonText: 'Выбрать систему'
    },
    {
      id: 'comfort',
      title: 'Комфорт',
      price: '425 000 ₽',
      description: 'Для домов большой площади и максимального комфорта.',
      features: [
        'Газгольдер 4800 л',
        'Монтаж с учетом ландшафта',
        'Автоматика контроля уровня',
        'Полный пакет документов'
      ],
      isHighlighted: false,
      buttonText: 'Выбрать систему'
    },
    {
      id: 'premium',
      title: 'Премиум',
      price: '475 000 ₽',
      description: 'Максимальная автономность и безопасность для коттеджа.',
      features: [
        'Газгольдер 5700 л',
        'Премиальная автоматика',
        'Подогрев редуктора',
        'Полный пакет документов'
      ],
      isHighlighted: false,
      buttonText: 'Выбрать систему'
    }
  ];

  return (
    <section id="systems" className="bg-white py-16 md:py-24 px-4 text-[#0a1e3f]">
      <div className="max-w-7xl mx-auto">
        
        {/* Заголовок секции */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-4 uppercase leading-tight">
            Выберите готовую <span className="text-[#0ea5e9]">систему</span>
          </h2>
          <p className="text-base md:text-lg font-medium max-w-2xl mx-auto">
            Мы подготовили несколько типовых решений. Не знаете, что выбрать? Пройдите короткий тест, и мы подберем идеальный вариант под ваш дом.
          </p>
        </div>

        {/* Сетка карточек: 5 колонок на больших экранах, 2 на средних, 1 на телефонах */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
          {systems.map((system) => (
            <div 
              key={system.id} 
              className={`relative flex flex-col justify-between p-5 md:p-6 transition-all duration-300 ${
                system.isHighlighted 
                  ? 'bg-[#e0f2fe] border-2 border-[#0ea5e9] shadow-[6px_6px_0_0_#0ea5e9] transform hover:-translate-y-1' 
                  : 'bg-white border-2 border-[#0a1e3f]/10 hover:border-[#0a1e3f]/30 hover:shadow-lg'
              }`}
            >
              {/* Бейдж для выделенной карточки */}
              {system.isHighlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#0ea5e9] text-white px-3 py-1 text-xs font-black uppercase tracking-wider whitespace-nowrap">
                  Хит продаж
                </div>
              )}

              <div>
                <h3 className="text-lg md:text-xl font-black uppercase mb-2 mt-2">
                  {system.title}
                </h3>
                <div className={`text-2xl md:text-3xl font-black mb-3 ${system.isHighlighted ? 'text-[#0ea5e9]' : 'text-[#0a1e3f]'}`}>
                  {system.price}
                </div>
                <p className="text-xs md:text-sm font-medium text-[#0a1e3f]/70 mb-4 min-h-[40px]">
                  {system.description}
                </p>
                
                <ul className="space-y-2 mb-6">
                  {system.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-xs md:text-sm font-medium">
                      <FaCheck className="text-[#0ea5e9] mt-1 flex-shrink-0" size={12} />
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Кнопка */}
              <button
                onClick={() => handleSystemSelect(system.title)}
                className={`w-full py-3 px-2 font-black uppercase tracking-wider text-xs md:text-sm transition-colors ${
                  system.isHighlighted
                    ? 'bg-[#0ea5e9] text-white hover:bg-[#0a1e3f] shadow-[3px_3px_0_0_#0a1e3f]'
                    : 'bg-transparent border-2 border-[#0a1e3f] text-[#0a1e3f] hover:bg-[#0a1e3f] hover:text-white'
                }`}
              >
                {system.buttonText}
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Pricing;