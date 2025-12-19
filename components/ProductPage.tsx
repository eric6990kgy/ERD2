import React, { useState } from 'react';
import { Star, MapPin, Lock, ShieldCheck, ChevronRight, Check, ChevronDown, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { useToast } from '../contexts/ToastContext';

interface ProductPageProps {
  productId?: number;
}

const ProductPage: React.FC<ProductPageProps> = ({ productId = 1 }) => {
  const { t } = useLanguage();
  const { addToCart, setCartOpen } = useCart();
  const { addToast } = useToast();
  const [isAdding, setIsAdding] = useState(false);

  const productData = {
    1: { type: 'desktop', nameKey: 'prod_1_name', descKey: 'prod_1_desc', price: '1249', image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=800&auto=format&fit=crop', features: ['prod_1_feat1', 'prod_1_feat2', 'prod_1_feat3'] },
    2: { type: 'phone', nameKey: 'prod_2_name', descKey: 'prod_2_desc', price: '899', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop', features: ['prod_2_feat1', 'prod_2_feat2', 'prod_2_feat3'] },
    3: { type: 'accessory', nameKey: 'prod_3_name', descKey: 'prod_3_desc', price: '349', image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=800&auto=format&fit=crop', features: ['prod_3_feat1', 'prod_3_feat2', 'prod_3_feat3'] },
    4: { type: 'accessory', nameKey: 'prod_4_name', descKey: 'prod_4_desc', price: '299', image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=800&auto=format&fit=crop', features: ['prod_4_feat1', 'prod_4_feat2', 'prod_4_feat3'] },
    5: { type: 'accessory', nameKey: 'prod_5_name', descKey: 'prod_5_desc', price: '1099', image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800&auto=format&fit=crop', features: ['prod_5_feat1', 'prod_5_feat2', 'prod_5_feat3'] },
    6: { type: 'accessory', nameKey: 'prod_6_name', descKey: 'prod_6_desc', price: '149', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&auto=format&fit=crop', features: ['prod_6_feat1', 'prod_6_feat2', 'prod_6_feat3'] }
  };

  const currentProduct = productData[productId as keyof typeof productData] || productData[1];

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart();
    addToast(t('added_to_cart'), 'success');
    setTimeout(() => setIsAdding(false), 1000);
  };

  return (
    <div className="animate-fade-in-up">
    <section className="py-8 bg-white text-frenchNavy">
      <div className="container mx-auto px-4 mb-4">
        <nav className="text-xs text-gray-500 flex items-center gap-1">
            <span className="hover:underline cursor-pointer">{t('breadcrumb_home')}</span>
            <ChevronRight size={12} />
            <span className="font-bold text-frenchNavy">{t(currentProduct.nameKey)}</span>
        </nav>
      </div>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-5 space-y-4">
            <div className="relative aspect-[4/5] bg-gray-50 overflow-hidden rounded-lg border border-gray-100 shadow-sm">
               <img src={currentProduct.image} alt={t(currentProduct.nameKey)} className="w-full h-full object-cover object-center" />
            </div>
          </div>
          <div className="lg:col-span-4 space-y-6">
            <div className="border-b border-gray-200 pb-4">
                <h1 className="text-2xl md:text-3xl font-serif font-medium leading-tight text-frenchNavy mb-2">{t(currentProduct.nameKey)}</h1>
                <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (<Star key={i} size={16} className="text-mutedGold fill-mutedGold" />))}
                    </div>
                    <span className="text-blue-700 hover:underline cursor-pointer">{t('product_reviews')}</span>
                </div>
            </div>
            <div className="space-y-1">
                <div className="flex items-start">
                    <span className="text-xs font-medium relative top-1">€</span>
                    <span className="text-4xl font-medium text-frenchNavy">{currentProduct.price}</span>
                </div>
            </div>
            <div className="space-y-3 pt-2">
                <h4 className="font-bold text-sm text-frenchNavy uppercase tracking-wide">{t('product_feat_header')}</h4>
                <ul className="space-y-3 text-sm text-gray-700 list-disc pl-4 marker:text-gray-400">
                    <li className="leading-relaxed pl-1">{t(currentProduct.descKey)}</li>
                    {currentProduct.features.map((f, i) => (<li key={i} className="leading-relaxed pl-1">{t(f)}</li>))}
                </ul>
            </div>
          </div>
          <div className="lg:col-span-3">
            <div className="border border-gray-200 rounded-lg p-5 shadow-sm bg-white sticky top-24">
                <div className="text-2xl font-bold text-frenchNavy mb-4">€{currentProduct.price}.00</div>
                <button onClick={handleAddToCart} className={`w-full text-white font-medium py-2.5 rounded-full shadow-sm transition-all text-sm flex items-center justify-center gap-2 ${isAdding ? 'bg-green-600' : 'bg-mutedGold hover:bg-yellow-600'}`}>{isAdding && <Check size={18} />}{isAdding ? t('added_to_cart') : t('product_add_cart')}</button>
                <button onClick={() => setCartOpen(true)} className="w-full mt-3 bg-frenchNavy hover:bg-[#2A4B5F] text-white font-medium py-2.5 rounded-full shadow-sm transition-colors text-sm">{t('product_buy_now')}</button>
            </div>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
};

export default ProductPage;