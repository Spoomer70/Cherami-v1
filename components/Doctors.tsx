
import React from 'react';

const Doctors: React.FC = () => {
  const specialists = [
    {
      name: 'Елена Беляева',
      role: 'Главный врач, косметолог',
      specialty: 'Аппаратные и инъекционные методики',
      experience: '15 лет опыта',
      image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=800&auto=format&fit=crop'
    },
    {
      name: 'Марина Соколова',
      role: 'Врач-дерматовенеролог',
      specialty: 'Лечение акне и розацеа',
      experience: '12 лет опыта',
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop'
    },
    {
      name: 'Анна Волкова',
      role: 'Врач-косметолог',
      specialty: 'Лазерное омоложение Fotona 4D',
      experience: '10 лет опыта',
      image: 'https://images.unsplash.com/photo-1559839734-2b71f1e3c770?q=80&w=800&auto=format&fit=crop'
    },
    {
      name: 'Ирина Кузнецова',
      role: 'Эстетист по телу',
      specialty: 'RSL-скульптурирование и уходы',
      experience: '8 лет опыта',
      image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?q=80&w=800&auto=format&fit=crop'
    }
  ];

  return (
    <section id="doctors" className="py-16 md:py-24 bg-white dark:bg-slate-950 transition-colors">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <span className="text-gold-500 font-medium uppercase tracking-[0.3em] text-[10px] md:text-sm mb-4 block">Экспертность</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 dark:text-white">Наши специалисты</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-light text-base md:text-lg">
            Врачи клиники Cher Ami — это признанные эксперты, регулярно проходящие обучение в ведущих центрах эстетической медицины.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-8">
          {specialists.map((doc) => (
            <div key={doc.name} className="group">
              <div className="relative overflow-hidden rounded-[25px] md:rounded-[32px] mb-6 aspect-[3/4] bg-slate-100 dark:bg-slate-800">
                <img 
                  src={doc.image} 
                  alt={doc.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-90 dark:opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6 md:p-8">
                  <button className="bg-white text-slate-900 w-full py-3 rounded-full font-bold text-xs md:text-sm uppercase tracking-wider translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    Записаться
                  </button>
                </div>
              </div>
              <h3 className="text-xl md:text-2xl font-serif font-bold mb-1 tracking-tight dark:text-white">{doc.name}</h3>
              <p className="text-gold-500 font-semibold text-[10px] md:text-xs uppercase tracking-widest mb-3">{doc.role}</p>
              <p className="text-slate-400 dark:text-slate-500 text-xs md:text-sm font-light leading-relaxed">{doc.specialty}</p>
              <div className="mt-4 flex items-center gap-2">
                <span className="h-px w-6 bg-gold-200 dark:bg-gold-800"></span>
                <span className="text-[10px] text-slate-400 dark:text-slate-600 uppercase tracking-widest font-bold">{doc.experience}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Doctors;