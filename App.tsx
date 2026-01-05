
import React, { useState, useEffect } from 'react';
import Header from './components/Header.tsx';
import Hero from './components/Hero.tsx';
import Promotions from './components/Promotions.tsx';
import ProblemGrid from './components/ProblemGrid.tsx';
import Bestsellers from './components/Bestsellers.tsx';
import FaceTabs from './components/FaceTabs.tsx';
import BodySection from './components/BodySection.tsx';
import Doctors from './components/Doctors.tsx';
import Reviews from './components/Reviews.tsx';
import MedicineList from './components/MedicineList.tsx';
import Footer from './components/Footer.tsx';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      <Header isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      <main className="flex-grow">
        <Hero />
        <Promotions />
        <ProblemGrid />
        <Bestsellers />
        <FaceTabs />
        <BodySection />
        <Doctors />
        <Reviews />
        <MedicineList />
      </main>
      <Footer />
      
      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-12 h-12 bg-white/80 dark:bg-slate-800/80 backdrop-blur shadow-xl border border-gold-100 dark:border-slate-700 rounded-full flex items-center justify-center text-gold-500 hover:bg-gold-500 hover:text-white transition-all active:scale-90"
        >
          ↑
        </button>
      </div>
    </div>
  );
};

export default App;
