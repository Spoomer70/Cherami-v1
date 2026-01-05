import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';

const container = document.getElementById('root');

if (container) {
  try {
    const root = createRoot(container);
    
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );

    // Удаление экрана загрузки
    const hideLoader = () => {
      const loader = document.getElementById('loading-screen');
      if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 500);
      }
    };

    // Ждем, пока React закончит первую отрисовку
    requestAnimationFrame(() => {
      setTimeout(hideLoader, 300);
    });

  } catch (err) {
    console.error("React Render Error:", err);
    const text = document.getElementById('loading-text');
    if (text) text.innerHTML = '<span style="color:red">Ошибка запуска. Очистите кэш.</span>';
  }
} else {
  console.error("Critical: #root not found");
}