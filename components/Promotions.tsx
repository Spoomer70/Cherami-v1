
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const promotions = [
  {
    id: 1,
    title: 'Знакомство с клиникой',
    discount: '-10%',
    desc: 'На первый визит к любому специалисту для новых пациентов.',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1200&auto=format&fit=crop',
    cta: 'Получить бонус'
  },
  {
    id: 2,
    title: 'Весеннее сияние с GeneO+',
    discount: 'Спеццена',
    desc: 'Комплексный уход за кожей лица: очищение, питание и оксигенация.',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1200&auto=format&fit=crop',
    cta: 'Записаться по акции'
  },
  {
    id: 3,
    title: 'Лазерная эпиляция',
    discount: '-20%',
    desc: 'При покупке абонемента от 5 процедур на любую зону.',
    image: 'https://images.unsplash.com/photo-1552693673-1bf958298935?q=80&w=1200&auto=format&fit=crop',
    cta: 'Выбрать пакет'
  }
];

const Promotions: React.FC = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev === promotions.length - 1 ? 0 : prev + 1));
  const prev = () => setCurrent((prev) => (prev === 0 ? promotions.length - 1 : prev - 1));

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-12 md:py-20 bg-white dark:bg-slate-950 transition-colors overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between mb-8 md:mb-12">
          <div>
            <h2 className="text-2xl md:text-5xl font-bold mb-4 dark:text-white">Акции</h2>
            <div className="h-1 w-20 bg-gold-500 rounded-full" />
          </div>
          <div className="hidden md:flex gap-4">
            <button onClick={prev} className="p-4 border border-gold-200 dark:border-slate-800 rounded-full text-gold-500 hover:bg-gold-500 hover:text-white transition-all">
              <ChevronLeft size={24} />
            </button>
            <button onClick={next} className="p-4 border border-gold-200 dark:border-slate-800 rounded-full text-gold-500 hover:bg-gold-500 hover:text-white transition-all">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${current * 100}%)` }}>
            {promotions.map((promo) => (
              <div key={promo.id} className="min-w-full px-1">
                <div className="relative h-[450px] md:h-[500px] rounded-[30px] md:rounded-[40px] overflow-hidden group bg-slate-100 dark:bg-slate-900 shadow-xl">
                  <img 
                    src={promo.image} 
                    alt={promo.title} 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-90 dark:opacity-70"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/40 to-transparent" />
                  
                  <div className="relative h-full flex flex-col justify-center p-6 md:p-16 max-w-2xl text-white">
                    <div className="flex items-center gap-2 mb-4 md:mb-6 text-gold-400">
                      <Sparkles size={18} />
                      <span className="uppercase tracking-[0.2em] font-bold text-[10px] md:text-sm">Действующая акция</span>
                    </div>
                    <h3 className="text-2xl md:text-6xl font-bold mb-3 md:mb-4 leading-tight">{promo.title} <br/><span className="text-gold-500">{promo.discount}</span></h3>
                    <p className="text-sm md:text-xl text-slate-200 mb-6 md:mb-8 font-light leading-relaxed">{promo.desc}</p>
                    <div>
                      <button className="bg-gold-500 text-white px-8 md:px-10 py-3 md:py-4 rounded-full font-bold text-base md:text-lg hover:bg-gold-600 transition-all shadow-xl shadow-gold-500/20 active:scale-95">
                        {promo.cta}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-3 mt-6 md:mt-8">
            {promotions.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${current === idx ? 'w-8 md:w-12 bg-gold-500' : 'w-3 md:w-4 bg-slate-200 dark:bg-slate-800'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Promotions;