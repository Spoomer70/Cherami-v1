
import React from 'react';
import { Quote, Star } from 'lucide-react';

const Reviews: React.FC = () => {
  const reviews = [
    {
      name: 'Екатерина М.',
      text: 'Делала процедуру Ultraformer MPT. Результат превзошел все ожидания! Лицо подтянулось, кожа стала более плотной. Сама клиника — это отдельный вид эстетического удовольствия.',
      procedure: 'Ultraformer MPT',
      date: '12 марта 2024'
    },
    {
      name: 'Анастасия К.',
      text: 'Лучшая эпиляция в городе. Очень внимательные доктора и современное оборудование. Уже после первой процедуры на Estetica заметила разницу. Рекомендую Cher Ami!',
      procedure: 'Лазерная эпиляция',
      date: '28 февраля 2024'
    },
    {
      name: 'Ольга С.',
      text: 'Врач Елена Беляева — настоящий профессионал. Обратилась с проблемой пигментации, подобрали курс на Fotona. Кожа теперь сияет, тон ровный. Спасибо за вашу работу!',
      procedure: 'Удаление пигментации',
      date: '15 января 2024'
    }
  ];

  return (
    <section className="py-24 bg-gold-50/30 overflow-hidden relative">
      {/* Decorative large serif letter in background */}
      <div className="absolute -right-20 -bottom-20 text-[400px] font-serif font-bold text-gold-100/50 pointer-events-none select-none">C</div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Отзывы пациентов</h2>
            <p className="text-slate-500 font-light text-lg italic">
              «Красота — это не только внешность, но и внутреннее ощущение уверенности. Мы помогаем его обрести.»
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i+20}`} alt="user" />
                </div>
              ))}
            </div>
            <div className="text-sm">
              <p className="font-bold text-slate-900">4.9 / 5.0</p>
              <p className="text-slate-400">на основе 200+ отзывов</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div 
              key={idx} 
              className="bg-white p-10 rounded-[40px] shadow-sm hover:shadow-xl hover:shadow-gold-500/5 transition-all duration-500 border border-gold-100/50 relative group"
            >
              <Quote className="absolute top-10 right-10 text-gold-100 group-hover:text-gold-200 transition-colors" size={48} />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-gold-500 text-gold-500" />
                ))}
              </div>

              <p className="text-slate-600 leading-relaxed mb-8 font-light italic">
                "{review.text}"
              </p>

              <div className="flex flex-col border-t border-slate-50 pt-6">
                <span className="font-bold text-slate-900 mb-1">{review.name}</span>
                <div className="flex justify-between items-center text-[10px] uppercase tracking-widest font-bold">
                  <span className="text-gold-500">{review.procedure}</span>
                  <span className="text-slate-300">{review.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="inline-flex items-center gap-2 text-slate-900 font-bold hover:text-gold-500 transition-colors group">
            Смотреть все отзывы
            <span className="w-8 h-px bg-slate-900 group-hover:bg-gold-500 group-hover:w-12 transition-all"></span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
