import React from 'react';
import { CreditCard, Headphones, RotateCcw, Truck, Wrench } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const TrustBar: React.FC = () => {
  const { t } = useLanguage();

  const trustItems = [
    {
      icon: <Truck size={24} strokeWidth={1} />,
      title: t('trust_delivery_title'),
      desc: t('trust_delivery_desc')
    },
    {
      icon: <Wrench size={24} strokeWidth={1} />,
      title: t('trust_support_title'),
      desc: t('trust_support_desc')
    },
    {
      icon: <CreditCard size={24} strokeWidth={1} />,
      title: t('trust_payment_title'),
      desc: t('trust_payment_desc')
    },
    {
      icon: <RotateCcw size={24} strokeWidth={1} />,
      title: t('trust_return_title'),
      desc: t('trust_return_desc')
    }
  ];

  return (
    <section className="bg-white border-b border-gray-100 py-10 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.05)] relative z-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          {trustItems.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center space-y-2 pt-4 md:pt-0 hover:bg-gray-50/50 transition-colors duration-300 rounded-lg group cursor-default">
              <div className="text-frenchNavy mb-1 group-hover:text-mutedGold transition-colors duration-300">
                {item.icon}
              </div>
              <h3 className="font-serif font-bold text-frenchNavy text-sm uppercase tracking-wider">{item.title}</h3>
              <p className="text-gray-500 text-xs font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;