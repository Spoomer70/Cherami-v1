
import React from 'react';
import { MapPin, Phone, Instagram, Clock, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div className="space-y-6">
            <h3 className="text-3xl font-serif font-bold text-white tracking-widest">CHER AMI</h3>
            <p className="text-sm leading-relaxed">
              Клиника экспертной косметологии. Сочетаем передовые технологии и индивидуальный подход к каждому пациенту.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-gold-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-gold-500 transition-colors font-bold">
                VK
              </a>
            </div>
          </div>

          {/* Contacts */}
          <div className="space-y-6">
            <h4 className="text-white font-bold text-lg">Контакты</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-gold-500 shrink-0" size={20} />
                <span>Томск, ул. Учебная 7</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-gold-500 shrink-0" size={20} />
                <a href="tel:+73822000000" className="hover:text-white transition-colors">+7 (3822) 00-00-00</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-gold-500 shrink-0" size={20} />
                <a href="mailto:info@cherami.ru" className="hover:text-white transition-colors">info@cherami.ru</a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-6">
            <h4 className="text-white font-bold text-lg">Режим работы</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Clock className="text-gold-500 shrink-0" size={20} />
                <div>
                  <p>Пн — Сб: 09:00 - 21:00</p>
                  <p>Вс: 10:00 - 18:00</p>
                </div>
              </li>
            </ul>
            <div className="pt-4">
              <button className="text-gold-400 font-bold border-b border-gold-400/30 pb-1 hover:text-white hover:border-white transition-all">
                Как проехать?
              </button>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-6">
            <h4 className="text-white font-bold text-lg">Пациентам</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">Специалисты</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Прайс-лист</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Подарочные карты</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Акции</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Правовая информация</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-10 text-center text-xs space-y-4">
          <p>© {new Date().getFullYear()} CHER AMI. Все права защищены.</p>
          <p className="uppercase tracking-widest text-slate-600">
            Лицензия № ЛО-70-01-000000 от 01.01.2023. Имеются противопоказания. Необходима консультация специалиста.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
