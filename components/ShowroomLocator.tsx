import React from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const ShowroomLocator: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-softCream py-16 border-t border-gray-100">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row rounded-2xl overflow-hidden shadow-xl bg-white">
            
            {/* Image Side - Pop-up Store */}
            <div className="lg:w-1/2 relative min-h-[300px]">
                <img 
                    src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1200&auto=format&fit=crop" 
                    alt="Lumina Pop-up Store" 
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-frenchNavy/20 mix-blend-multiply"></div>
                <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg text-xs font-bold text-frenchNavy flex items-center gap-2">
                    <MapPin size={14} className="text-mutedGold" />
                    {t('showroom_loc')}
                </div>
            </div>

            {/* Content Side */}
            <div className="lg:w-1/2 p-10 lg:p-16 flex flex-col justify-center bg-frenchNavy text-white relative overflow-hidden">
                {/* Decorative background element */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                
                <span className="uppercase tracking-[0.2em] text-xs font-medium text-mutedGold mb-2 block">
                    {t('nav_new')}
                </span>

                <h2 className="font-serif text-3xl md:text-4xl mb-4 relative z-10 leading-tight">
                    {t('showroom_title')}
                </h2>
                
                <p className="text-gray-300 mb-8 leading-relaxed text-lg font-light relative z-10 border-l-2 border-mutedGold pl-4">
                    {t('showroom_subtitle')}
                </p>
                
                <div className="grid grid-cols-2 gap-4 mb-8 text-sm text-gray-400 relative z-10">
                    <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-mutedGold rounded-full"></span>
                        Touch Screen Phones
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-mutedGold rounded-full"></span>
                        Laptops
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-mutedGold rounded-full"></span>
                        Digital Cameras
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-mutedGold rounded-full"></span>
                        Smart Coffee Machines
                    </div>
                </div>

                <button className="w-fit bg-white/10 hover:bg-white hover:text-frenchNavy text-white border border-white/30 px-8 py-3 rounded text-sm font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 relative z-10 group backdrop-blur-sm">
                    {t('showroom_btn')}
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
            </div>

        </div>
      </div>
    </section>
  );
};

export default ShowroomLocator;