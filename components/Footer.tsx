import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin, Send } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-frenchNavy text-white border-t border-white/10">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            
            {/* Brand Column */}
            <div className="space-y-4">
                <div className="text-2xl font-serif font-bold tracking-tighter cursor-pointer">
                    Lumina<span className="text-mutedGold">.</span>Tech
                </div>
                <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                    {t('footer_tagline')}
                </p>
                <div className="flex gap-4 pt-2">
                    <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-mutedGold transition-colors"><Instagram size={16} /></a>
                    <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-mutedGold transition-colors"><Facebook size={16} /></a>
                    <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-mutedGold transition-colors"><Twitter size={16} /></a>
                    <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-mutedGold transition-colors"><Linkedin size={16} /></a>
                </div>
            </div>

            {/* Links Columns */}
            <div>
                <h5 className="uppercase text-xs tracking-widest text-mutedGold mb-6 font-bold">{t('footer_help')}</h5>
                <ul className="text-sm text-gray-400 space-y-3">
                    <li className="hover:text-white cursor-pointer transition-colors">Suivre ma commande</li>
                    <li className="hover:text-white cursor-pointer transition-colors">Retours & Échanges</li>
                    <li className="hover:text-white cursor-pointer transition-colors">FAQ</li>
                    <li className="hover:text-white cursor-pointer transition-colors">Contact</li>
                </ul>
            </div>
            
            <div>
                <h5 className="uppercase text-xs tracking-widest text-mutedGold mb-6 font-bold">{t('footer_legal')}</h5>
                <ul className="text-sm text-gray-400 space-y-3">
                    <li className="hover:text-white cursor-pointer transition-colors">Mentions Légales</li>
                    <li className="hover:text-white cursor-pointer transition-colors">CGV</li>
                    <li className="hover:text-white cursor-pointer transition-colors">Confidentialité</li>
                    <li className="hover:text-white cursor-pointer transition-colors">Cookies</li>
                </ul>
            </div>

            {/* Newsletter Column */}
            <div>
                <h5 className="font-serif text-xl mb-4 text-white">{t('footer_newsletter_title')}</h5>
                <p className="text-xs text-gray-400 mb-4 leading-relaxed">
                    {t('footer_newsletter_desc')}
                </p>
                <div className="relative">
                    <input 
                        type="email" 
                        placeholder={t('footer_newsletter_placeholder')}
                        className="w-full bg-transparent border-b border-gray-600 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-mutedGold transition-colors"
                    />
                    <button className="absolute right-0 bottom-2 text-mutedGold hover:text-white transition-colors">
                        <Send size={16} />
                    </button>
                </div>
            </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/5 text-center md:flex md:justify-between md:text-left">
            <p className="text-xs text-gray-600">&copy; 2024 Lumina Tech France. {t('footer_rights')}</p>
            <div className="flex justify-center gap-4 mt-4 md:mt-0 opacity-50 grayscale hover:grayscale-0 transition-all">
                {/* Simulated Payment Icons */}
                <div className="h-5 w-8 bg-white/10 rounded"></div>
                <div className="h-5 w-8 bg-white/10 rounded"></div>
                <div className="h-5 w-8 bg-white/10 rounded"></div>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;