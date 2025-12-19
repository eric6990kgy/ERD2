import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Loader2, CreditCard, ShoppingBag, Truck } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';

interface CheckoutFlowProps {
    onNavigate: (view: 'home' | 'product' | 'philosophy' | 'tracking') => void;
}

const CheckoutFlow: React.FC<CheckoutFlowProps> = ({ onNavigate }) => {
  const { isCartOpen, setCartOpen, cartCount, clearCart } = useCart();
  const { t } = useLanguage();
  const [step, setStep] = useState<'summary' | 'processing' | 'success'>('summary');

  useEffect(() => {
    if (isCartOpen) {
        setStep('summary');
    }
  }, [isCartOpen]);

  const handlePay = () => {
    setStep('processing');
    setTimeout(() => {
        setStep('success');
        clearCart();
    }, 2500);
  };

  const handleClose = () => {
      setCartOpen(false);
  };

  const handleTrackOrder = () => {
      setCartOpen(false); // Close modal
      onNavigate('tracking'); // Navigate to tracking page
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-frenchNavy/60 backdrop-blur-sm" onClick={handleClose}></div>

      {/* Modal */}
      <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl relative z-10 overflow-hidden animate-scale-in">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
            <h3 className="font-serif text-xl text-frenchNavy flex items-center gap-2">
                <ShoppingBag size={20} />
                {t('checkout_title')}
            </h3>
            <button onClick={handleClose} className="text-gray-400 hover:text-frenchNavy">
                <X size={24} />
            </button>
        </div>

        {/* Content */}
        <div className="p-6 min-h-[400px] flex flex-col">
            
            {step === 'summary' && (
                <div className="flex-1 flex flex-col space-y-6 animate-fade-in-up">
                    <div>
                        <h4 className="text-sm uppercase tracking-wide text-gray-500 font-bold mb-3">{t('checkout_summary')}</h4>
                        <div className="flex items-center gap-4 bg-white border border-gray-100 p-3 rounded-lg">
                            <img src="https://picsum.photos/id/4/80/80" className="w-16 h-16 object-cover rounded" alt="Product" />
                            <div className="flex-1">
                                <p className="font-medium text-frenchNavy">{t('product_title')}</p>
                                <p className="text-sm text-gray-500">Qty: {cartCount > 0 ? cartCount : 1}</p>
                            </div>
                            <div className="font-bold text-frenchNavy">€349.00</div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <h4 className="text-sm uppercase tracking-wide text-gray-500 font-bold mb-2">{t('checkout_shipping_address')}</h4>
                            <div className="p-3 bg-gray-50 rounded text-sm text-gray-700 leading-relaxed border border-gray-200">
                                <p className="font-bold text-frenchNavy">Jean Dupont</p>
                                <p>12 Avenue des Champs-Élysées</p>
                                <p>75008 Paris, France</p>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-sm uppercase tracking-wide text-gray-500 font-bold mb-2">{t('checkout_payment')}</h4>
                            <div className="flex items-center gap-3 p-3 border border-gray-200 rounded">
                                <CreditCard size={20} className="text-frenchNavy" />
                                <span className="text-sm font-medium">Visa •••• 4242</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-auto pt-4">
                        <div className="flex justify-between items-center mb-4 text-xl font-bold text-frenchNavy border-t border-gray-100 pt-4">
                            <span>Total</span>
                            <span>€{cartCount > 0 ? 349 * cartCount : 349}.00</span>
                        </div>
                        <button 
                            onClick={handlePay}
                            className="w-full bg-frenchNavy hover:bg-[#2A4B5F] text-white py-3.5 rounded-lg font-bold shadow-lg transition-all transform active:scale-95"
                        >
                            {t('checkout_pay_btn')}
                        </button>
                    </div>
                </div>
            )}

            {step === 'processing' && (
                <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 animate-fade-in-up">
                    <div className="relative">
                        <div className="w-16 h-16 border-4 border-gray-200 border-t-frenchNavy rounded-full animate-spin"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <img src="https://picsum.photos/id/4/20/20" className="w-5 h-5 rounded-full opacity-50" />
                        </div>
                    </div>
                    <p className="text-lg font-medium text-frenchNavy">{t('checkout_processing')}</p>
                </div>
            )}

            {step === 'success' && (
                <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 animate-scale-in">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center shadow-sm mb-2">
                        <CheckCircle size={40} strokeWidth={2.5} />
                    </div>
                    
                    <div>
                        <h3 className="text-2xl font-serif font-bold text-frenchNavy mb-2">{t('checkout_success_title')}</h3>
                        <p className="text-gray-500 max-w-xs mx-auto leading-relaxed text-sm">
                            {t('checkout_success_desc')}
                        </p>
                    </div>

                    <div className="bg-gray-50 px-6 py-3 rounded-lg border border-dashed border-gray-300">
                        <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">{t('checkout_order_num')}</p>
                        <p className="font-mono font-bold text-frenchNavy text-lg">#FR-89210</p>
                    </div>

                    <div className="w-full space-y-3 mt-2">
                        <button 
                            onClick={handleTrackOrder}
                            className="w-full bg-frenchNavy hover:bg-[#2A4B5F] text-white py-3 rounded-lg font-medium shadow transition-colors flex items-center justify-center gap-2"
                        >
                            <Truck size={18} />
                            {t('checkout_track_order')}
                        </button>
                        <button 
                            onClick={handleClose}
                            className="w-full text-gray-500 hover:text-frenchNavy py-2 rounded-lg font-medium transition-colors text-sm"
                        >
                            {t('checkout_continue')}
                        </button>
                    </div>
                </div>
            )}

        </div>
      </div>
    </div>
  );
};

export default CheckoutFlow;