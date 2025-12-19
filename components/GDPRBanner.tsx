import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const GDPRBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    // Simulate checking local storage
    const timer = setTimeout(() => setIsVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] p-6 z-40 animate-slide-up">
      <div className="container mx-auto max-w-5xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left flex-1">
          <h4 className="font-serif text-frenchNavy font-medium">{t('gdpr_title')}</h4>
          <p className="text-sm text-gray-500 leading-relaxed">
            {t('gdpr_desc')}
            <a href="#" className="underline ml-1 hover:text-frenchNavy">{t('gdpr_link')}</a>
          </p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setIsVisible(false)}
            className="px-6 py-2 border border-gray-300 text-gray-600 text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            {t('gdpr_settings')}
          </button>
          <button 
            onClick={() => setIsVisible(false)}
            className="px-6 py-2 bg-frenchNavy text-white text-sm font-medium hover:bg-gray-800 transition-colors shadow-sm"
          >
            {t('gdpr_accept')}
          </button>
        </div>
        <button onClick={() => setIsVisible(false)} className="absolute top-4 right-4 md:hidden text-gray-400">
            <X size={20} />
        </button>
      </div>
    </div>
  );
};

export default GDPRBanner;