import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, Pause, Play, Sparkles, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const slides = [
    {
      id: 1, // Lumina Station Desktop
      image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=1920&auto=format&fit=crop",
      tagKey: 'hero_collection',
      titleKey: 'hero_title',
      subtitleKey: 'hero_subtitle'
    },
    {
      id: 2, // Smartphone
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1920&auto=format&fit=crop",
      tagKey: 'filter_tech',
      titleKey: 'prod_2_desc', 
      subtitleKey: 'hero_phone_desc'
    },
    {
      id: 3, // Headphones
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1920&auto=format&fit=crop",
      tagKey: 'nav_audio',
      titleKey: 'prod_3_name',
      subtitleKey: 'prod_3_feat1'
    }
  ];

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 6000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsPlaying(false);
  };

  return (
    <section className="relative w-full h-[85vh] overflow-hidden group">
      
      {/* Slides */}
      {slides.map((slide, index) => (
        <div 
            key={slide.id}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        >
            <img 
                src={slide.image} 
                alt="Hero"
                className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[10000ms] ease-linear ${index === currentSlide ? 'scale-105' : 'scale-100'}`}
            />
             <div className="absolute inset-0 bg-gradient-to-r from-frenchNavy/90 via-frenchNavy/40 to-transparent mix-blend-multiply"></div>
             <div className="absolute inset-0 bg-black/10"></div>
        </div>
      ))}

      {/* Navigation Controls */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-sm border border-white/20 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-4 group-hover:translate-x-0"
      >
          <ChevronLeft size={24} />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-sm border border-white/20 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0"
      >
          <ChevronRight size={24} />
      </button>

      {/* Content Layer */}
      <div className="relative z-20 container mx-auto px-6 h-full flex flex-col justify-center">
        <div className="mb-6 flex flex-wrap gap-3 animate-fade-in-up">
            {/* ONLY show Concierge for Desktop (Slide 1) */}
            {slides[currentSlide].id === 1 && (
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 text-white/90 text-xs font-bold tracking-wide shadow-lg transition-all duration-500">
                    <Sparkles size={14} className="text-mutedGold" />
                    <span>{t('hero_badge_speed')}</span>
                </div>
            )}
            
            {/* Warranty Badge - 5Y for Desktop, 3Y for Phone (Strict Translated Text) */}
            {slides[currentSlide].id === 1 && (
                <div className="inline-flex items-center gap-2 bg-green-900/40 backdrop-blur-md border border-green-400/30 rounded-full px-4 py-1.5 text-white/90 text-xs font-bold tracking-wide shadow-lg animate-fade-in">
                    <ShieldCheck size={14} className="text-green-400" />
                    <span>{t('warranty_badge_5y')}</span>
                </div>
            )}
            {slides[currentSlide].id === 2 && (
                <div className="inline-flex items-center gap-2 bg-green-900/40 backdrop-blur-md border border-green-400/30 rounded-full px-4 py-1.5 text-white/90 text-xs font-bold tracking-wide shadow-lg animate-fade-in">
                    <ShieldCheck size={14} className="text-green-400" />
                    <span>{t('warranty_badge_3y')}</span>
                </div>
            )}
        </div>

        {slides.map((slide, index) => (
             index === currentSlide && (
                <div key={slide.id} className="max-w-xl text-white space-y-6 animate-fade-in-up">
                    <span className="uppercase tracking-[0.2em] text-sm font-medium text-mutedGold border border-mutedGold/30 px-3 py-1 w-fit backdrop-blur-sm">
                        {t(slide.tagKey)}
                    </span>
                    
                    <h1 className="font-serif text-5xl md:text-7xl leading-tight drop-shadow-lg" dangerouslySetInnerHTML={{ __html: t(slide.titleKey) }}></h1>
                    
                    <p className="text-lg md:text-xl font-light text-gray-100 opacity-90 leading-relaxed max-w-lg border-l-2 border-mutedGold pl-4">
                        {t(slide.subtitleKey)}
                    </p>

                    <div className="pt-8 flex gap-4">
                        <button className="bg-white text-frenchNavy px-8 py-4 font-medium tracking-wide hover:bg-mutedGold hover:text-white transition-all duration-300 flex items-center gap-2 group shadow-lg">
                        {t('hero_btn_discover')}
                        <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="border border-white/50 text-white px-8 py-4 font-medium tracking-wide hover:bg-white/10 transition-all duration-300 backdrop-blur-sm hover:border-white">
                        {t('hero_btn_craft')}
                        </button>
                    </div>
                </div>
             )
        ))}
      </div>

      <div className="absolute bottom-10 left-0 right-0 z-30 flex justify-center items-center gap-6">
          <div className="flex gap-2">
            {slides.map((_, idx) => (
                <button 
                    key={idx}
                    onClick={() => { setCurrentSlide(idx); setIsPlaying(false); }}
                    className={`h-1 transition-all duration-500 rounded-full ${idx === currentSlide ? 'w-12 bg-mutedGold' : 'w-4 bg-white/30 hover:bg-white/60'}`}
                />
            ))}
          </div>
          <button onClick={() => setIsPlaying(!isPlaying)} className="text-white/50 hover:text-white">
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          </button>
      </div>
    </section>
  );
};

export default Hero;