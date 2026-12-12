const Features = () => {
  // Массив с новыми данными в нужном порядке
  const features = [
    {
      icon: '💰', 
      title: 'ВЫГОДНЫЕ ЦЕНЫ',
      desc: 'Мы являемся дилерами крупнейших производителей'
    },
    {
      icon: '⏱️', 
      title: 'УСТАНОВКА ГАЗГОЛЬДЕРА ЗА 1 ДЕНЬ',
      desc: 'Уже в день монтажа ваш дом будет с газом'
    },
    {
      icon: '🤝', 
      title: 'ПЛАТИТЕ ТОЛЬКО ЗА РЕЗУЛЬТАТ',
      desc: 'Вы оплачиваете только выполненные работы'
    },
    {
      icon: '💳',
      title: 'УДОБНАЯ СИСТЕМА ОПЛАТЫ',
      desc: 'Оплата по счету, Qr-коду, терминалу, СБП'
    }
  ];

  return (
    <section className="py-16 md:py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Сетка: 1 колонка на телефоне, 2 на планшете, 4 на десктопе */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
          
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="border-l-4 border-[#0ea5e9] pl-6 py-2 flex flex-col h-full"
            >
              {/* Иконка */}
              <div className="text-4xl mb-4">
                {feature.icon}
              </div>
              
              {/* Заголовок */}
              <h3 className="text-lg md:text-xl font-black uppercase text-[#0a1e3f] mb-3 leading-tight">
                {feature.title}
              </h3>
              
              {/* Описание */}
              <p className="text-[#0a1e3f]/80 text-sm md:text-base font-medium leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Features;