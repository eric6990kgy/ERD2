import React from 'react';
import { Star, CheckCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const ReviewsSection: React.FC = () => {
  const { t } = useLanguage();

  const reviews = [
    {
      name: "Emma D.",
      role: "Marketing Director",
      text: t('review_1_text'),
      rating: 5,
      date: "Oct 2023"
    },
    {
      name: "Thomas L.",
      role: "Architecte",
      text: t('review_3_text'),
      rating: 5,
      date: "Sept 2023"
    },
    {
      name: "Sophie M.",
      role: "Paris",
      text: t('review_2_text'),
      rating: 5,
      date: "Oct 2023"
    }
  ];

  return (
    <section className="bg-white py-20 border-t border-gray-100">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl font-serif text-frenchNavy">{t('reviews_title')}</h2>
            <div className="flex items-center justify-center gap-2">
                <div className="flex text-mutedGold">
                    {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="currentColor" />)}
                </div>
                <span className="text-frenchNavy font-bold">4.9/5</span>
                <span className="text-gray-400">|</span>
                <span className="text-gray-500 text-sm">TrustPilot</span>
            </div>
            <p className="text-gray-500 font-light">{t('reviews_subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, idx) => (
                <div key={idx} className="bg-gray-50 p-8 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow duration-300 relative">
                    {/* Quote Icon Background */}
                    <div className="absolute top-6 right-6 text-frenchNavy/5 font-serif text-8xl leading-none select-none">"</div>
                    
                    <div className="flex items-center gap-1 mb-4">
                        {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} size={14} className="text-mutedGold fill-mutedGold" />
                        ))}
                    </div>

                    <p className="text-frenchNavy text-sm leading-relaxed mb-6 italic relative z-10">
                        "{review.text}"
                    </p>

                    <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                        <div>
                            <p className="font-bold text-frenchNavy text-sm">{review.name}</p>
                            <p className="text-xs text-gray-500">{review.role}</p>
                        </div>
                        <div className="flex items-center gap-1 text-green-600 text-[10px] uppercase font-bold bg-green-50 px-2 py-1 rounded-full border border-green-100">
                            <CheckCircle size={10} />
                            {t('reviews_verified')}
                        </div>
                    </div>
                </div>
            ))}
        </div>

      </div>
    </section>
  );
};

export default ReviewsSection;