import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useToast } from '../contexts/ToastContext';
import { ArrowRight, Heart } from 'lucide-react';

interface HomeCollectionProps {
  onProductClick: (id: number) => void;
}

type Category = 'all' | 'audio' | 'lifestyle' | 'tech';

const HomeCollection: React.FC<HomeCollectionProps> = ({ onProductClick }) => {
  const { t } = useLanguage();
  const { addToast } = useToast();
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (e: React.MouseEvent, id: number) => {
      e.stopPropagation();
      if (favorites.includes(id)) {
          setFavorites(prev => prev.filter(fav => fav !== id));
          addToast(t('nav_design_philosophy') === "設計理念" ? "已從收藏移除" : "Removed from wishlist", 'info');
      } else {
          setFavorites(prev => [...prev, id]);
          addToast(t('nav_design_philosophy') === "設計理念" ? "已加入收藏清單" : "Added to wishlist", 'love');
      }
  };

  const categories: { id: Category; label: string }[] = [
      { id: 'all', label: t('filter_all') },
      { id: 'tech', label: t('filter_tech') },
      { id: 'audio', label: t('filter_audio') },
      { id: 'lifestyle', label: t('filter_lifestyle') }
  ];

  const products = [
    {
      id: 1, 
      category: 'tech',
      nameKey: 'prod_1_name',
      descKey: 'prod_1_desc',
      price: '1249€',
      image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=800&auto=format&fit=crop',
      hoverImage: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 2, 
      category: 'tech',
      nameKey: 'prod_2_name',
      descKey: 'prod_2_desc',
      price: '899€',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop',
      hoverImage: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 3, 
      category: 'audio',
      nameKey: 'prod_3_name',
      descKey: 'prod_3_desc',
      price: '349€',
      image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=800&auto=format&fit=crop',
      hoverImage: 'https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 4, 
      category: 'tech',
      nameKey: 'prod_4_name',
      descKey: 'prod_4_desc',
      price: '299€',
      image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=800&auto=format&fit=crop',
      hoverImage: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 5, // Lumina Pad Pro (Tablet)
      category: 'tech', 
      nameKey: 'prod_5_name',
      descKey: 'prod_5_desc',
      price: '1099€',
      // High-quality tablet main image
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800&auto=format&fit=crop',
      // High-quality tablet hover image
      hoverImage: 'https://images.unsplash.com/photo-1611186871348-b1ec696e5205?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 6,
      category: 'lifestyle',
      nameKey: 'prod_6_name',
      descKey: 'prod_6_desc',
      price: '149€',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&auto=format&fit=crop',
      hoverImage: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=800&auto=format&fit=crop'
    }
  ];

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <h2 className="text-3xl font-serif text-frenchNavy">{t('collection_title')}</h2>
            <div className="flex gap-4 overflow-x-auto pb-2 w-full md:w-auto">
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`text-sm font-medium px-4 py-2 rounded-full transition-all whitespace-nowrap ${
                            activeCategory === cat.id ? 'bg-frenchNavy text-white shadow-md' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                        }`}
                    >
                        {cat.label}
                    </button>
                ))}
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div 
              key={product.id} 
              onClick={() => onProductClick(product.id)} 
              className="group cursor-pointer flex flex-col gap-4 animate-fade-in-up"
            >
              <div className="relative aspect-square bg-gray-50 rounded-lg overflow-hidden border border-gray-100 shadow-sm">
                <img 
                  src={product.image} 
                  alt={t(product.nameKey)} 
                  className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ease-in-out opacity-100 group-hover:opacity-0" 
                />
                <img 
                  src={product.hoverImage} 
                  alt={t(product.nameKey)} 
                  className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-in-out opacity-0 group-hover:opacity-100 scale-105 group-hover:scale-100" 
                />
                
                <button 
                  onClick={(e) => toggleFavorite(e, product.id)} 
                  className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm p-2 rounded-full text-frenchNavy hover:text-red-500 transition-colors z-10 shadow-sm hover:scale-110 active:scale-90"
                >
                    <Heart size={18} className={favorites.includes(product.id) ? "fill-red-500 text-red-500" : ""} />
                </button>

                <div className="absolute inset-0 bg-frenchNavy/0 group-hover:bg-frenchNavy/5 transition-colors duration-300 pointer-events-none"></div>
                
                <div className="absolute bottom-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <button className="bg-white text-frenchNavy shadow-md px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-mutedGold hover:text-white transition-colors">
                        {t('collection_view_product')} <ArrowRight size={14} />
                    </button>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-start">
                    <h3 className="font-serif text-xl text-frenchNavy group-hover:text-mutedGold transition-colors">{t(product.nameKey)}</h3>
                    <span className="font-bold text-mutedGold">{product.price}</span>
                </div>
                <p className="text-sm text-gray-500">{t(product.descKey)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeCollection;