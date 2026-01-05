
import React from 'react';
import { Sparkles, Activity, TrendingDown, Eraser, Sun, Droplet } from 'lucide-react';

const ProblemGrid: React.FC = () => {
  const problems = [
    { title: 'Акне', icon: Activity, desc: 'Лечение воспалений и постакне' },
    { title: 'Омоложение', icon: Sparkles, desc: 'Работа с морщинами и тургором' },
    { title: 'Похудение', icon: TrendingDown, desc: 'Коррекция объемов и целлюлита' },
    { title: 'Лишние волосы', icon: Eraser, desc: 'Лазерная эпиляция на Estetica' },
    { title: 'Пигментация', icon: Sun, desc: 'Удаление пятен и выравнивание тона' },
    { title: 'Сосуды', icon: Droplet, desc: 'Удаление купероза и сеточек' },
  ];

  return (
    <section className="py-16 md:py-20 bg-white dark:bg-slate-950 transition-colors">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-12 md:text-left md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 dark:text-white">С чем мы работаем?</h2>
          <div className="h-1 w-20 bg-gold-500 mx-auto md:mx-0 rounded-full" />
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {problems.map((problem) => (
            <div 
              key={problem.title} 
              className="group p-6 md:p-8 border border-slate-50 dark:border-slate-800 rounded-3xl hover:border-gold-200 dark:hover:border-gold-500/30 hover:shadow-2xl hover:shadow-gold-500/5 transition-all duration-300 cursor-pointer bg-white dark:bg-slate-900"
            >
              <div className="w-12 h-12 md:w-14 md:h-14 bg-gold-50 dark:bg-gold-900/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gold-500 group-hover:text-white transition-all duration-300 text-gold-500 dark:text-gold-400">
                <problem.icon size={28} />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-2 group-hover:text-gold-500 dark:text-white transition-colors">{problem.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 font-light text-sm md:text-base">{problem.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemGrid;