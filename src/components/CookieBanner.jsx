import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Проверяем, принимал ли пользователь уже cookies
    const cookieAccepted = localStorage.getItem('cookie_accepted');
    if (!cookieAccepted) {
      setIsVisible(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookie_accepted', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-[#0a1e3f] text-white p-4 md:p-6 z-50 shadow-[0_-5px_20px_rgba(0,0,0,0.2)]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm md:text-base font-medium">
          Мы используем файлы cookie и обрабатываем персональные данные для улучшения работы сайта. 
          Продолжая пользоваться сайтом, вы соглашаетесь с нашей{' '}
          <Link to="/privacy" className="text-[#0ea5e9] hover:underline font-bold">
            Политикой конфиденциальности
          </Link>.
        </p>
        <button
          onClick={acceptCookies}
          className="w-full md:w-auto whitespace-nowrap bg-[#0ea5e9] hover:bg-white hover:text-[#0a1e3f] text-white px-6 py-2.5 font-bold uppercase transition-colors"
        >
          Принять
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;