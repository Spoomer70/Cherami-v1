
import React from 'react';

const Bestsellers: React.FC = () => {
  const products = [
    { 
      name: 'Ultraformer MPT', 
      desc: 'SMAS-лифтинг нового поколения для четкого контура лица', 
      tag: 'Хит', 
      image: 'https://images.unsplash.com/photo-1616391182219-e080b4d1043a?q=80&w=800&auto=format&fit=crop'
    },
    { 
      name: 'Fotona 4D', 
      desc: 'Многоуровневое лазерное омоложение без реабилитации', 
      tag: 'Хит', 
      image: 'https://images.unsplash.com/photo-1512290903422-d52259690d1b?q=80&w=800&auto=format&fit=crop'
    },
    { 
      name: 'Infini', 
      desc: 'Фракционный микроигольчатый RF для сияния кожи', 
      tag: 'New', 
      image: 'https://images.unsplash.com/photo-1522337332266-ed8fc036a55d?q=80&w=800&auto=format&fit=crop'
    },
    { 
      name: 'Estetica', 
      desc: 'Интеллектуальная лазерная эпиляция для всех типов волос', 
      tag: 'New', 
      image: 'https://images.unsplash.com/photo-1552693673-1bf958298935?q=80&w=800&auto=format&fit=crop'
    },
  ];

  return (
    <section className="py-16 md:py-20 bg-slate-50 dark:bg-slate-900 transition-colors">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 md:mb-12 text-center dark:text-white">Хиты продаж</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((item) => (
            <div key={item.name} className="bg-white dark:bg-slate-800 rounded-[32px] overflow-hidden shadow-lg hover:-translate-y-2 transition-all duration-500 border border-slate-100 dark:border-slate-700 flex flex-col h-full">
              <div className="h-48 md:h-64 overflow-hidden relative bg-slate-200 dark:bg-slate-700">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover"
                />
                <span className={`absolute top-4 left-4 px-4 py-1.5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest text-white ${item.tag === 'Хит' ? 'bg-gold-500' : 'bg-blue-500'}`}>
                  {item.tag}
                </span>
              </div>
              <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold mb-3 dark:text-white">{item.name}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm leading-relaxed mb-6">{item.desc}</p>
                </div>
                <button className="w-full py-3 rounded-full border border-gold-500 text-gold-500 font-bold hover:bg-gold-500 hover:text-white transition-all text-xs md:text-sm uppercase tracking-wider">
                  Подробнее
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Bestsellers;