import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Palette, Type, MousePointerClick, BrainCircuit } from 'lucide-react';

const DesignPhilosophy: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-softCream min-h-screen py-20 animate-fade-in-up">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Header Slide */}
        <div className="text-center mb-24 space-y-6">
          <span className="bg-frenchNavy text-white px-4 py-1 text-sm tracking-widest uppercase rounded-full">
            {t('philo_core_concept')}
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-frenchNavy leading-tight">
            {t('philo_title')}
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 font-light max-w-3xl mx-auto border-b-2 border-mutedGold pb-8 inline-block">
            {t('philo_subtitle')}
          </p>
        </div>

        {/* 1. Core Concept - Split View */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-32 bg-white p-10 rounded-2xl shadow-sm border border-gray-100">
           <div className="space-y-6">
               <div className="p-4 bg-frenchNavy/5 w-fit rounded-lg">
                   <BrainCircuit size={40} className="text-frenchNavy" strokeWidth={1.5} />
               </div>
               <h2 className="text-3xl font-serif text-frenchNavy">{t('philo_core_title')}</h2>
               <p className="text-lg text-gray-600 leading-relaxed font-light">
                   {t('philo_core_desc')}
               </p>
           </div>
           <div className="relative h-64 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
               {/* Abstract representation of Amazon vs Vogue */}
               <div className="absolute inset-0 flex">
                   <div className="w-1/2 bg-gray-200 flex flex-col justify-center items-center text-gray-400 p-6 border-r border-white">
                        <span className="font-bold text-xl uppercase tracking-wider">Conversion</span>
                        <span className="text-xs mt-2 text-center">Structure, Speed, Trust (Amazon)</span>
                   </div>
                   <div className="w-1/2 bg-frenchNavy flex flex-col justify-center items-center text-white p-6">
                        <span className="font-serif italic text-2xl">Émotion</span>
                        <span className="text-xs mt-2 text-center text-mutedGold">Story, Art, Desire (Luxe)</span>
                   </div>
               </div>
           </div>
        </div>

        {/* 2. Color Palette */}
        <div className="mb-32">
            <div className="flex items-center gap-4 mb-10">
                <Palette size={32} className="text-mutedGold" />
                <h2 className="text-3xl font-serif text-frenchNavy">{t('philo_color_title')}</h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
                {/* Navy */}
                <div className="group cursor-pointer">
                    <div className="h-40 bg-frenchNavy rounded-t-xl shadow-lg group-hover:-translate-y-2 transition-transform duration-300"></div>
                    <div className="bg-white p-6 rounded-b-xl border border-t-0 border-gray-200">
                        <h4 className="font-bold text-frenchNavy mb-1">#1B3A4B</h4>
                        <p className="text-sm text-gray-500">{t('philo_color_navy')}</p>
                    </div>
                </div>
                {/* Gold */}
                <div className="group cursor-pointer">
                    <div className="h-40 bg-mutedGold rounded-t-xl shadow-lg group-hover:-translate-y-2 transition-transform duration-300"></div>
                    <div className="bg-white p-6 rounded-b-xl border border-t-0 border-gray-200">
                        <h4 className="font-bold text-mutedGold mb-1">#C5A065</h4>
                        <p className="text-sm text-gray-500">{t('philo_color_gold')}</p>
                    </div>
                </div>
                {/* Cream */}
                <div className="group cursor-pointer">
                    <div className="h-40 bg-softCream border border-gray-200 rounded-t-xl shadow-lg group-hover:-translate-y-2 transition-transform duration-300"></div>
                    <div className="bg-white p-6 rounded-b-xl border border-t-0 border-gray-200">
                        <h4 className="font-bold text-gray-400 mb-1">#F9F7F2</h4>
                        <p className="text-sm text-gray-500">{t('philo_color_cream')}</p>
                    </div>
                </div>
            </div>
        </div>

        {/* 3. Typography */}
        <div className="mb-32">
             <div className="flex items-center gap-4 mb-10">
                <Type size={32} className="text-mutedGold" />
                <h2 className="text-3xl font-serif text-frenchNavy">{t('philo_typo_title')}</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-xl border-l-4 border-frenchNavy shadow-sm">
                    <p className="font-serif text-5xl text-frenchNavy mb-4">Ag</p>
                    <h3 className="font-serif text-2xl mb-2">Playfair Display</h3>
                    <p className="text-gray-500 text-sm">{t('philo_typo_serif')}</p>
                </div>
                <div className="bg-white p-8 rounded-xl border-l-4 border-mutedGold shadow-sm">
                    <p className="font-sans text-5xl text-frenchNavy mb-4">Ag</p>
                    <h3 className="font-sans text-2xl mb-2 font-bold">Lato</h3>
                    <p className="text-gray-500 text-sm">{t('philo_typo_sans')}</p>
                </div>
            </div>
        </div>

        {/* 4. UX Psychology */}
        <div className="bg-white rounded-2xl p-10 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-4 mb-10">
                <MousePointerClick size={32} className="text-mutedGold" />
                <h2 className="text-3xl font-serif text-frenchNavy">{t('philo_ux_title')}</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-4">
                    <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600 font-bold text-xl">1</div>
                    <h3 className="text-xl font-bold text-frenchNavy">{t('philo_ux_1')}</h3>
                    <p className="text-gray-600 leading-relaxed">
                        {t('philo_ux_1_desc')}
                    </p>
                </div>
                <div className="space-y-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl">2</div>
                    <h3 className="text-xl font-bold text-frenchNavy">{t('philo_ux_2')}</h3>
                    <p className="text-gray-600 leading-relaxed">
                        {t('philo_ux_2_desc')}
                    </p>
                </div>
            </div>
        </div>

      </div>
    </section>
  );
};

export default DesignPhilosophy;