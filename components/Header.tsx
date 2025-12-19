import React, { useState } from 'react';
import { ShoppingBag, Menu, Search, ChevronDown, MonitorPlay } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';

interface HeaderProps {
    onNavigate: (view: 'home' | 'product' | 'philosophy' | 'tracking') => void;
    currentView: 'home' | 'product' | 'philosophy' | 'tracking';
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentView }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t, language } = useLanguage();
  const { cartCount, setCartOpen } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full shadow-md bg-white">
      {/* Trust Banner - Top Bar */}
      <div className="bg-frenchNavy text-white text-xs py-1.5 px-4 text-center tracking-wide font-medium">
        <span className="inline-flex items-center gap-2">
          <span>{t('shipping_banner')}</span>
        </span>
      </div>

      {/* Main Header Container */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-3 flex items-center gap-4 lg:gap-8 justify-between">
          
          {/* Mobile Menu & Logo Wrapper */}
          <div className="flex items-center gap-4 shrink-0">
            <button 
              className="md:hidden text-frenchNavy"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu size={24} strokeWidth={1.5} />
            </button>

            {/* Logo */}
            <div 
                className="text-2xl font-serif font-bold tracking-tighter text-frenchNavy cursor-pointer"
                onClick={() => onNavigate('home')}
            >
              Lumina<span className="text-mutedGold">.</span>Tech
            </div>
          </div>

          {/* Amazon-style Search Bar - Center */}
          <div className="hidden md:flex flex-1 max-w-2xl relative">
             <div className="flex w-full">
                <div className="bg-gray-100 flex items-center px-3 border-r border-gray-300 rounded-l text-xs text-gray-500 cursor-pointer hover:bg-gray-200 transition-colors">
                    {t('header_all_cats')} <ChevronDown size={12} className="ml-1"/>
                </div>
                <input 
                    type="text" 
                    placeholder={t('search_placeholder')}
                    className="w-full py-2.5 px-4 bg-white border border-gray-300 border-l-0 focus:outline-none focus:border-mutedGold focus:ring-1 focus:ring-mutedGold placeholder-gray-400 text-sm text-frenchNavy"
                />
                <button className="bg-mutedGold hover:bg-yellow-600 text-white px-4 rounded-r transition-colors flex items-center justify-center">
                    <Search size={20} />
                </button>
             </div>
          </div>

          {/* User Actions - Right */}
          <div className="flex items-center gap-6 shrink-0 text-frenchNavy text-sm">
            {/* Design Philosophy Button (For Presentation) */}
            <button 
                onClick={() => onNavigate(currentView === 'philosophy' ? 'home' : 'philosophy')}
                className={`flex items-center gap-2 border px-3 py-1.5 rounded transition-colors ${currentView === 'philosophy' ? 'bg-frenchNavy text-white border-frenchNavy' : 'border-gray-200 text-gray-500 hover:text-frenchNavy'}`}
            >
                <MonitorPlay size={16} />
                <span className="font-bold text-xs">{t('nav_design_philosophy')}</span>
            </button>

            <div className="hidden md:flex flex-col items-start leading-tight cursor-pointer hover:underline">
               <span className="text-[10px] block">{t('nav_login')}</span>
               <span className="font-bold flex items-center gap-1">{t('header_account')} <ChevronDown size={10} /></span>
            </div>
            
            <div 
                className="hidden md:flex flex-col items-start leading-tight cursor-pointer hover:underline"
                onClick={() => onNavigate('tracking')}
            >
               <span className="text-[10px] block">{t('header_returns_label')}</span>
               <span className="font-bold">{t('nav_returns_orders')}</span>
            </div>

            {/* Cart Button */}
            <button 
                className="relative flex items-center hover:text-mutedGold transition-colors"
                onClick={() => setCartOpen(true)}
            >
              <ShoppingBag size={28} strokeWidth={1.5} />
              <span className={`absolute -top-1 -right-1 bg-mutedGold text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white transition-transform duration-300 ${cartCount > 0 ? 'scale-100' : 'scale-0'}`}>
                  {cartCount}
              </span>
              <span className="hidden md:block font-bold ml-1 mt-3">{t('nav_cart')}</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Sub-Nav (Secondary) */}
      <div className="bg-frenchNavy text-white py-2 px-6 hidden md:flex items-center gap-6 text-xs font-medium tracking-wide">
         <div className="flex items-center gap-1 cursor-pointer font-bold"><Menu size={16}/> {t('header_all_menu')}</div>
         <a href="#" className="hover:underline">{t('nav_new')}</a>
         <a href="#" className="hover:underline">{t('nav_audio')}</a>
         <a href="#" className="hover:underline">{t('nav_home')}</a>
         <a href="#" className="hover:underline">{t('nav_history')}</a>
         <span className="flex-1"></span>
         <span className="text-mutedGold">{t('shipping_banner')}</span>
      </div>
    </header>
  );
};

export default Header;