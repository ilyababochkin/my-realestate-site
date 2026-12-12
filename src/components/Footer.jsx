import { FaTelegramPlane, FaWhatsapp, FaPhone } from 'react-icons/fa';
import { Link } from 'react-router-dom'; // Добавлено для юридических ссылок
import logo from '../assets/logo.png';

const Footer = () => {
  const socialLinks = {
    max: 'https://max.ru/u/f9LHodD0cOJ-ewdYIE47m68m_vlDAy73L27bfxUarFzyNiuwGm0cnrMlaIU',
    telegram: 'https://t.me/Aleksandr86Khaerov',
    whatsapp: 'https://wa.me/79053212221',
  };

  return (
    <footer className="bg-[#e0f2fe] text-[#0a1e3f] py-10 md:py-12 px-4 border-t-8 border-[#0ea5e9]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
        
        {/* ЛЕВАЯ КОЛОНКА: ЛОГОТИП */}
        <div className="flex justify-center md:justify-start">
          <img src={logo} alt="Автономные технологии" className="h-12 md:h-14 w-auto object-contain" />
        </div>

        {/* ЦЕНТРАЛЬНАЯ КОЛОНКА: ТЕКСТ */}
        <div className="text-center">
          <h4 className="font-black text-base md:text-lg uppercase tracking-wider text-[#0a1e3f]">
            Автономные технологии
          </h4>
        </div>

        {/* ПРАВАЯ КОЛОНКА: СОЦИАЛЬНЫЕ СЕТИ */}
        <div className="flex justify-center md:justify-end gap-3 md:gap-4">
          <a href={socialLinks.max} target="_blank" rel="noopener noreferrer" className="w-11 h-11 flex items-center justify-center bg-[#0ea5e9] hover:bg-[#0a1e3f] transition text-white" title="MAX">
            <span className="text-xs font-black">MAX</span>
          </a>
          <a href={socialLinks.telegram} target="_blank" rel="noopener noreferrer" className="w-11 h-11 flex items-center justify-center bg-[#0ea5e9] hover:bg-[#0a1e3f] transition text-white" title="Telegram">
            <FaTelegramPlane size={24} />
          </a>
          <a href={socialLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="w-11 h-11 flex items-center justify-center bg-[#0ea5e9] hover:bg-[#0a1e3f] transition text-white" title="WhatsApp">
            <FaWhatsapp size={24} />
          </a>
        </div>
      </div>

      {/* НИЖНЯЯ ЧАСТЬ: РЕКВИЗИТЫ, ТЕЛЕФОН И ЮРИДИЧЕСКАЯ ИНФОРМАЦИЯ */}
      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-[#0a1e3f]/20 text-center text-xs md:text-sm font-medium text-[#0a1e3f]/80">
        
        {/* Юридические ссылки (152-ФЗ) */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-6 mb-4">
          <Link to="/privacy" className="hover:text-[#0ea5e9] transition-colors underline decoration-[#0a1e3f]/30 underline-offset-2">
            Политика конфиденциальности
          </Link>
          <a href="#" className="hover:text-[#0ea5e9] transition-colors underline decoration-[#0a1e3f]/30 underline-offset-2">
            Согласие на обработку персональных данных
          </a>
        </div>

        {/* Телефон */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <FaPhone className="text-[#0ea5e9]" />
          <a 
            href="tel:+79153830140" // Заменен номер
            className="hover:text-[#0ea5e9] transition-colors font-bold text-base md:text-lg"
          >
            +7 (915) 383-01-40
          </a>
        </div>

        {/* Реквизиты компании */}
        <div className="mb-4 space-y-1">
          <p className="font-bold">ООО «Комплекс-Инжиниринг»</p>
          <p>ИНН 5003066506, КПП 500301001</p>
          <p>142714, Московская область, г. Видное, с. Молоково, ул. Школьная, 6А</p>
        </div>

        {/* Копирайт и оферта */}
        <p className="text-[#0a1e3f]/50 mt-4">
          © {new Date().getFullYear()} ACOMV.PRO. Не является публичной офертой.
        </p>
      </div>
    </footer>
  );
};

export default Footer;