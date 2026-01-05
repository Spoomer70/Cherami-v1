
import React, { useState } from 'react';
import { FaceTabCategory } from '../types.ts';

const FaceTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FaceTabCategory>(FaceTabCategory.HARDWARE);

  const content = {
    [FaceTabCategory.HARDWARE]: [
      { name: 'SMAS Ultraformer MPT', desc: 'Глубокая подтяжка без скальпеля' },
      { name: 'RF Infini', desc: 'Микроигольчатое омоложение' },
      { name: 'ФДТ Light Care', desc: 'Фотодинамическая терапия' },
      { name: 'GeneO', desc: 'Оксигенация и питание 3-в-1' },
    ],
    [FaceTabCategory.LASER]: [
      { name: 'Fotona 4D', desc: 'Лазерная реконструкция лица' },
      { name: 'Шлифовки Fotona', desc: 'Обновление текстуры кожи' },
      { name: 'Clear & Brilliant', desc: 'Деликатный лазерный пилинг' },
      { name: 'Сосуды Estetica', desc: 'Бесследное удаление сосудов' },
    ],
    [FaceTabCategory.INJECTION]: [
      { name: 'Full Face', desc: 'Комплексная бьютификация' },
      { name: 'Ботокс / Диспорт', desc: 'Устранение мимических морщин' },
      { name: 'Контурная пластика губ', desc: 'Естественный объем и форма' },
      { name: 'Нити Aptos', desc: 'Нитевой лифтинг мягких тканей' },
    ],
    [FaceTabCategory.CARE]: [
      { name: 'GeneO+', desc: 'Голливудский уход за кожей' },
      { name: 'Dermadrop', desc: 'Безыгольная мезотерапия' },
      { name: 'Чистки лица', desc: 'Глубокое очищение и детокс' },
    ],
  };

  return (
    <section id="face" className="py-20 md:py-24 bg-white dark:bg-slate-950 transition-colors">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-4 dark:text-white">Уход за лицом</h2>
          <p className="text-slate-500 dark:text-slate-400 text-center mb-10 md:mb-12">Золотой стандарт современной косметологии</p>
          
          {/* Tabs Navigation */}
          <div className="flex flex-wrap justify-center gap-2 mb-8 md:mb-12 bg-slate-50 dark:bg-slate-900 p-2 rounded-2xl border dark:border-slate-800">
            {Object.values(FaceTabCategory).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 md:px-8 py-2 md:py-3 rounded-xl font-bold transition-all text-[10px] md:text-sm uppercase tracking-wider ${
                  activeTab === tab 
                  ? 'bg-white dark:bg-slate-800 text-gold-500 shadow-md scale-105' 
                  : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 animate-fadeIn">
            {content[activeTab].map((item) => (
              <div 
                key={item.name} 
                className="group flex items-center justify-between p-5 md:p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl hover:bg-white dark:hover:bg-slate-800 hover:shadow-xl hover:shadow-gold-500/5 border border-transparent hover:border-gold-100 dark:hover:border-gold-500/30 transition-all cursor-pointer"
              >
                <div>
                  <h4 className="text-lg md:text-xl font-bold mb-1 dark:text-white group-hover:text-gold-500 transition-colors">{item.name}</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm">{item.desc}</p>
                </div>
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white dark:bg-slate-700 flex items-center justify-center text-gold-500 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  →
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaceTabs;
