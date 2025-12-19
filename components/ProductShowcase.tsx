import React from 'react';
import { Star, MapPin, Lock, ShieldCheck, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const ProductShowcase: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-8 bg-white text-frenchNavy">
      
      {/* Breadcrumbs - Amazon style navigation structure */}
      <div className="container mx-auto px-4 mb-4">
        <nav className="text-xs text-gray-500 flex items-center gap-1">
            <span className="hover:underline cursor-pointer">{t('breadcrumb_home')}</span>
            <ChevronRight size={12} />
            <span className="hover:underline cursor-pointer">{t('breadcrumb_cat')}</span>
            <ChevronRight size={12} />
            <span className="hover:underline cursor-pointer">{t('breadcrumb_sub')}</span>
            <ChevronRight size={12} />
            <span className="font-bold text-frenchNavy">{t('product_title')}</span>
        </nav>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* LEFT: Gallery (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative aspect-[4/5] bg-gray-50 overflow-hidden rounded-lg border border-gray-100 group cursor-zoom-in">
               <img 
                src="https://picsum.photos/id/4/800/800" 
                alt="Casque Lumina Prestige"
                className="w-full h-full object-cover mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute top-4 left-0 bg-mutedGold text-white text-xs px-3 py-1 font-bold shadow-sm rounded-r">
                {t('product_bestseller')}
              </div>
            </div>
            {/* Thumbnails */}
            <div className="flex gap-3 overflow-x-auto pb-2">
               {[1, 6, 250, 4].map((id, idx) => (
                   <div key={idx} className={`w-20 h-20 shrink-0 rounded border cursor-pointer hover:border-mutedGold ${idx === 3 ? 'border-mutedGold ring-1 ring-mutedGold' : 'border-gray-200'}`}>
                        <img src={`https://picsum.photos/id/${id}/100/100`} alt="Thumbnail" className="w-full h-full object-cover rounded-sm" />
                   </div>
               ))}
            </div>
          </div>

          {/* MIDDLE: Product Info (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="border-b border-gray-200 pb-4">
                <h1 className="text-2xl md:text-3xl font-serif font-medium leading-tight text-frenchNavy mb-2">
                    {t('product_title')}
                </h1>
                
                <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} size={16} className="text-mutedGold fill-mutedGold" />
                        ))}
                        <ChevronDown size={12} className="text-gray-400 ml-1" />
                    </div>
                    <span className="text-blue-700 hover:underline hover:text-orange-700 cursor-pointer">
                        {t('product_reviews')}
                    </span>
                    <span className="text-gray-300">|</span>
                    <span className="text-gray-500 text-xs">{t('product_title_suffix')}</span>
                </div>
            </div>

            {/* Price Block */}
            <div className="space-y-1">
                <div className="flex items-start">
                    <span className="text-xs font-medium relative top-1">€</span>
                    <span className="text-4xl font-medium text-frenchNavy">349</span>
                    <span className="text-sm font-medium relative top-1">00</span>
                </div>
                <div className="text-sm text-gray-500">
                    {t('product_price_vat')} & <span className="text-blue-700 hover:underline cursor-pointer">{t('policy_return_short')}</span>
                </div>
                {/* Changed: Warranty Text with Icon instead of Installments */}
                <div className="flex items-center gap-2 text-sm font-medium text-frenchNavy mt-2">
                    <ShieldCheck size={16} className="text-green-600" />
                    {t('product_warranty_title')}
                </div>
            </div>

            {/* About this item (Bullet points) */}
            <div className="space-y-3 pt-2">
                <h4 className="font-bold text-sm text-frenchNavy uppercase tracking-wide">{t('product_feat_header')}</h4>
                <ul className="space-y-3 text-sm text-gray-700 list-disc pl-4 marker:text-gray-400">
                    {[
                      t('product_feat_1'),
                      t('product_feat_2'),
                      t('product_feat_3'),
                      t('product_feat_4')
                    ].map((feature, i) => (
                      <li key={i} className="leading-relaxed pl-1">
                        {feature}
                      </li>
                    ))}
                </ul>
            </div>
          </div>

          {/* RIGHT: The 'Buy Box' (3 Cols) */}
          <div className="lg:col-span-3">
            <div className="border border-gray-200 rounded-lg p-5 shadow-sm bg-white sticky top-24">
                {/* Price Again */}
                <div className="text-2xl font-bold text-frenchNavy mb-2">€349.00</div>
                
                {/* Delivery Info */}
                <div className="text-sm space-y-2 mb-4">
                     <div className="text-gray-700">
                        {t('delivery_free_bold')} <span className="font-bold">{t('delivery_date')}</span>.
                     </div>
                     <div className="text-xs text-gray-500 flex items-start gap-1">
                        <MapPin size={14} className="shrink-0 mt-0.5" />
                        <span>{t('location_label')}</span>
                     </div>
                     <div className="text-green-700 font-medium text-lg my-2">
                        {t('stock_in_stock')}
                     </div>
                </div>

                {/* Dropdown for Qty (Simulated) */}
                <div className="mb-4">
                    <select className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-md focus:ring-mutedGold focus:border-mutedGold block p-2 shadow-sm">
                        <option>Qté : 1</option>
                        <option>Qté : 2</option>
                        <option>Qté : 3</option>
                    </select>
                </div>

                {/* Buttons */}
                <div className="space-y-3">
                    <button className="w-full bg-mutedGold hover:bg-yellow-600 text-white font-medium py-2.5 rounded-full shadow-sm transition-colors text-sm">
                        {t('product_add_cart')}
                    </button>
                    <button className="w-full bg-frenchNavy hover:bg-[#2A4B5F] text-white font-medium py-2.5 rounded-full shadow-sm transition-colors text-sm">
                        {t('product_buy_now')}
                    </button>
                </div>

                {/* Secure Transaction / Seller Info */}
                <div className="mt-4 pt-4 border-t border-gray-100 text-xs space-y-2">
                    <div className="flex items-center gap-2 text-gray-600">
                        <Lock size={12} />
                        <span className="hover:text-blue-700 hover:underline cursor-pointer">{t('transaction_secure')}</span>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-2 text-gray-600 mt-2">
                        <span className="text-gray-500">{t('ships_from_label')}</span>
                        <span className="col-span-2 text-frenchNavy">{t('merchant_name')}</span>
                        
                        <span className="text-gray-500">{t('sold_by_label')}</span>
                        <span className="col-span-2 text-frenchNavy">{t('merchant_name')}</span>
                    </div>
                </div>

                {/* Verification Badge */}
                <div className="mt-4 bg-gray-50 p-2 rounded border border-gray-100 flex items-center gap-2 justify-center">
                    <ShieldCheck size={16} className="text-green-600" />
                    <span className="text-xs font-medium text-frenchNavy">{t('product_verified_badge')}</span>
                </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

// Helper component for star icon just in case
const ChevronDown = ({size, className}: {size: number, className?: string}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m6 9 6 6 6-6"/></svg>
)

export default ProductShowcase;