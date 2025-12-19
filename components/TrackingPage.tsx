import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Package, Truck, CheckCircle, MapPin } from 'lucide-react';

interface TrackingPageProps {
  orderId?: string;
  productId?: number;
}

const TrackingPage: React.FC<TrackingPageProps> = ({ orderId = "FR-89210", productId = 1 }) => {
  const { t, language } = useLanguage();
  const getProductImage = (id: number) => {
      const images: Record<number, string> = {
          1: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=800&auto=format&fit=crop',
          2: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop',
          3: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=800&auto=format&fit=crop',
          4: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=800&auto=format&fit=crop',
          5: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800&auto=format&fit=crop',
          6: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&auto=format&fit=crop'
      };
      return images[id] || images[1];
  };

  const getRelativeDate = (offset: number) => {
    const d = new Date(); d.setDate(d.getDate() + offset);
    return language === 'zh-TW' ? `${d.getMonth() + 1}月${d.getDate()}日` : d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  };

  const steps = [
    { label: t('track_step_1'), time: `${getRelativeDate(-2)}, 09:30`, completed: true, icon: CheckCircle },
    { label: t('track_step_2'), time: `${getRelativeDate(-1)}, 14:45`, completed: true, icon: Package },
    { label: t('track_step_3'), time: `${getRelativeDate(0)}, 08:15`, completed: true, current: true, icon: Truck },
    { label: t('track_step_4'), time: `${getRelativeDate(1)} (Est.)`, completed: false, icon: MapPin },
  ];

  return (
    <div className="animate-fade-in-up bg-gray-50 min-h-screen pb-20">
      <div className="bg-frenchNavy text-white py-8 px-6">
         <div className="container mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
             <div><h1 className="font-serif text-3xl mb-1">{t('track_header')}</h1><p className="opacity-80 font-mono text-sm">#{orderId}</p></div>
         </div>
      </div>
      <div className="container mx-auto px-4 -mt-6"><div className="grid grid-cols-1 lg:grid-cols-3 gap-8"><div className="lg:col-span-2 space-y-6"><div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 relative"><div className="absolute left-12 top-12 bottom-12 w-0.5 bg-gray-100"></div><div className="space-y-10">{steps.map((s, i) => { const Icon = s.icon; return (<div key={i} className="relative flex items-start gap-6"><div className={`z-10 w-12 h-12 rounded-full flex items-center justify-center border-4 ${s.current ? 'bg-frenchNavy border-gray-100 text-white shadow-lg' : s.completed ? 'bg-green-500 border-white text-white' : 'bg-white border-gray-200 text-gray-300'}`}><Icon size={s.current ? 24 : 20} /></div><div className={`pt-1 ${s.current ? 'opacity-100' : 'opacity-70'}`}><h4 className="font-bold text-lg">{s.label}</h4><p className="text-sm text-gray-500 font-mono mt-1">{s.time}</p></div></div>)})}</div></div></div><div className="lg:col-span-1"><div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 sticky top-24"><div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100"><div className="w-20 h-20 rounded bg-gray-50 overflow-hidden"><img src={getProductImage(productId)} alt="Product" className="w-full h-full object-cover" /></div><div><p className="text-frenchNavy font-bold">{t(`prod_${productId}_name`)}</p></div></div></div></div></div></div>
    </div>
  );
};

export default TrackingPage;