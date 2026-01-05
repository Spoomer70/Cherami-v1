
import React from 'react';
import { ShieldCheck } from 'lucide-react';

const MedicineList: React.FC = () => {
  const treatments = [
    'Лечение дерматитов и экзем',
    'Терапия розацеа и чувствительной кожи',
    'Безопасное удаление новообразований',
    'Лечение гипергидроза (потливости)',
    'Реабилитация после пластических операций',
    'Удаление шрамов и келоидных рубцов'
  ];

  return (
    <section id="medicine" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1000&auto=format&fit=crop" 
                alt="Medical Cosmetology Professional" 
                className="rounded-[40px] shadow-2xl relative z-10"
              />
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-gold-100 rounded-full -z-0" />
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-gold-50 rounded-[40px] -z-0" />
            </div>
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-bold mb-6">Врачебная косметология</h2>
            <p className="text-slate-500 mb-8 text-lg font-light">
              В Cher Ami мы относимся к красоте как к здоровью. Наши специалисты — врачи с высшим медицинским образованием, которые помогают решать серьезные дерматологические задачи.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
              {treatments.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <ShieldCheck className="text-gold-500 shrink-0 mt-1" size={20} />
                  <span className="text-slate-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <button className="mt-12 bg-gold-500 text-white px-10 py-4 rounded-full font-bold hover:bg-gold-600 transition-all shadow-xl shadow-gold-500/20">
              Записаться на консультацию
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MedicineList;
