
import React from 'react';
import { ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-24 pb-12 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gold-50 dark:bg-gold-900/10 -z-10 rounded-l-[50px] md:rounded-l-[100px] opacity-50 hidden md:block" />
      
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-24">
          <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
            <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold text-slate-900 dark:text-white leading-tight mb-4 md:mb-6">
              Экспертная <br />
              <span className="text-gold-500 italic">косметология</span> <br />
              в Томске
            </h1>
            <p className="text-base md:text-xl text-slate-500 dark:text-slate-400 mb-6 md:mb-8 max-w-lg mx-auto lg:mx-0 font-light leading-relaxed">
              Парк технологий последнего поколения: 
              <span className="text-slate-900 dark:text-slate-200 font-medium"> Fotona, Ultraformer, Infini, Clatuu. </span>
              Ваша естественная красота под защитой науки.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-gold-500 text-white px-8 md:px-10 py-3 md:py-4 rounded-full font-bold text-base md:text-lg hover:bg-gold-600 transition-all flex items-center justify-center gap-2 group">
                Подобрать процедуру
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border border-gold-500 text-gold-500 px-8 md:px-10 py-3 md:py-4 rounded-full font-bold text-base md:text-lg hover:bg-gold-50 dark:hover:bg-gold-900/20 transition-all">
                О клинике
              </button>
            </div>
          </div>

          <div className="flex-1 relative order-1 lg:order-2 w-full max-w-lg mx-auto lg:max-w-none">
            <div className="relative z-10 rounded-[30px] md:rounded-[40px] overflow-hidden shadow-2xl bg-slate-100 dark:bg-slate-800 aspect-[4/5] md:aspect-auto">
              <img 
                src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1000&auto=format&fit=crop" 
                alt="Cher Ami Aesthetic Face" 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 min-h-[350px] md:min-h-[500px]"
              />
            </div>
            {/* Floating Card - Hidden on very small mobile, visible on tablet+ */}
            <div className="absolute -bottom-6 -left-4 md:-bottom-10 md:-left-10 bg-white dark:bg-slate-900 p-4 md:p-6 rounded-2xl shadow-xl border border-gold-100 dark:border-slate-800 z-20">
              <div className="flex items-center gap-3 md:gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-gold-500 rounded-full flex items-center justify-center text-white font-bold text-lg md:text-xl">10+</div>
                <div>
                  <p className="text-[10px] md:text-xs text-slate-400 uppercase tracking-tighter">Лет опыта</p>
                  <p className="text-slate-900 dark:text-white font-bold text-sm md:text-base">Высшая категория</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;