const ServiceOffer = () => {
  // Массив с этапами работы и нужными эмодзи
  const steps = [
    {
      num: '01',
      icon: '✉️',
      title: 'Заявка',
      desc: 'Оставьте заявку на сайте или свяжитесь с нами по телефону.'
    },
    {
      num: '02',
      icon: '📞',
      title: 'Созвон с консультантом',
      desc: 'Обсудим ваши задачи, ответим на вопросы и подберем оборудование.'
    },
    {
      num: '03',
      icon: '👷',
      title: 'Выезд инженера на объект',
      desc: 'Специалист приедет на участок, оценит условия для монтажа и сделает замеры.'
    },
    {
      num: '04',
      icon: '📄📈',
      title: 'Подготовка и согласование КП',
      desc: 'Составим коммерческое предложение с точной стоимостью и графиком работ.'
    },
    {
      num: '05',
      icon: '👨‍🔧🛢️',
      title: 'Монтаж газгольдера',
      desc: 'Доставим оборудование, выполним установку и пусконаладку в течение 1 дня.'
    },
    {
      num: '06',
      icon: '💰',
      title: 'Оплата услуг',
      desc: 'Производится только после успешного выполнения всех монтажных работ.'
    }
  ];

  return (
    <section className="bg-[#0a1e3f] text-white py-16 md:py-24 px-4 overflow-hidden relative">
      {/* Декоративные пятна на фоне */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#0ea5e9] opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0ea5e9] opacity-10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-black uppercase leading-tight">
            Этапы <span className="text-[#0ea5e9]">работы</span>
          </h2>
          <p className="text-lg text-gray-300 font-medium mt-4 max-w-2xl mx-auto">
            Прозрачный процесс от первого звонка до заправленного газгольдера.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="bg-[#122c59] p-6 md:p-8 rounded-lg border-l-4 border-[#0ea5e9] hover:-translate-y-2 transition-transform duration-300 shadow-xl relative group"
            >
              {/* Номер этапа на фоне */}
              <div className="absolute top-4 right-4 text-6xl font-black text-white/5 group-hover:text-[#0ea5e9]/10 transition-colors">
                {step.num}
              </div>

              <div className="text-4xl mb-4">
                {step.icon}
              </div>
              <h3 className="text-lg md:text-xl font-black mb-3 text-white leading-tight">
                {step.title}
              </h3>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed relative z-10">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceOffer;