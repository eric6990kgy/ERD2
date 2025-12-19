import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="fixed top-32 right-4 z-40 animate-fade-in-up">
      <div className="bg-white/80 backdrop-blur-md border border-gray-200 shadow-sm rounded-full px-1 py-1 flex items-center gap-1 transition-all hover:shadow-md hover:bg-white">
        
        <button 
          onClick={() => setLanguage('fr')}
          className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-300 flex items-center gap-1.5 ${
            language === 'fr' 
              ? 'bg-frenchNavy text-white shadow-sm' 
              : 'text-gray-400 hover:text-frenchNavy hover:bg-gray-100'
          }`}
        >
          <span>🇫🇷</span>
          <span>FR</span>
        </button>

        <button 
          onClick={() => setLanguage('zh-TW')}
          className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-300 flex items-center gap-1.5 ${
            language === 'zh-TW' 
              ? 'bg-frenchNavy text-white shadow-sm' 
              : 'text-gray-400 hover:text-frenchNavy hover:bg-gray-100'
          }`}
        >
          <span>🇹🇼</span>
          <span>繁</span>
        </button>

        <button 
          onClick={() => setLanguage('en')}
          className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-300 flex items-center gap-1.5 ${
            language === 'en' 
              ? 'bg-frenchNavy text-white shadow-sm' 
              : 'text-gray-400 hover:text-frenchNavy hover:bg-gray-100'
          }`}
        >
          <span>🇺🇸</span>
          <span>EN</span>
        </button>

      </div>
    </div>
  );
};

export default LanguageSwitcher;