
import React from 'react';

const BodySection: React.FC = () => {
  const sections = [
    {
      title: 'Похудение',
      items: [
        { name: 'Криолиполиз Clatuu', desc: 'Замораживание жировых клеток' },
        { name: 'RSL-скульптурирование', desc: 'Виброкомпрессионный массаж' }
      ]
    },
    {
      title: 'Качество кожи',
      items: [
        { name: 'RF Body Up (Infini)', desc: 'Лифтинг и уплотнение кожи' },
        { name: 'Удаление стрий', desc: 'Работа с растяжками и рубцами' }
      ]
    },
    {
      title: 'Массаж',
      items: [
        { name: 'Лимфодренажный', desc: 'Устранение отеков и детокс' },
        { name: 'Ручной (Авторский)', desc: 'Глубокая проработка мышц' }
      ]
    }
  ];

  return (
    <section id="body" className="py-24 bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gold-500/10 skew-x-12 transform translate-x-1/2" />
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Красота тела</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {sections.map((section) => (
            <div key={section.title} className="space-y-8">
              <h3 className="text-2xl font-serif font-bold text-gold-500 flex items-center gap-4">
                <span className="h-0.5 w-8 bg-gold-500" />
                {section.title}
              </h3>
              <div className="space-y-6">
                {section.items.map((item) => (
                  <div key={item.name} className="group cursor-pointer">
                    <h4 className="text-xl font-bold mb-1 group-hover:text-gold-500 transition-colors">{item.name}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                    <div className="h-px w-0 group-hover:w-full bg-gold-500/30 transition-all duration-500 mt-4" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BodySection;
