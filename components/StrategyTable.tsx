import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const StrategyTable: React.FC = () => {
  const { t } = useLanguage();

  const strategies = [
    {
      element: "Réassurance (Warranty)",
      englishOriginal: "Standard Policy",
      frenchTranscreation: "Garantie 2 ans incluse",
      rationale: t('rationale_warranty')
    },
    {
      element: "Logistique (Shipping)",
      englishOriginal: "Fast Shipping",
      frenchTranscreation: "Colissimo / Expédié de Paris",
      rationale: t('rationale_shipping')
    },
    {
      element: "Call to Action (Button)",
      englishOriginal: "Shop Now",
      frenchTranscreation: "Découvrir / L'Excellence",
      rationale: t('rationale_cta')
    },
    {
      element: "Support",
      englishOriginal: "Support 24/7",
      frenchTranscreation: "Service Client Parisien",
      rationale: t('rationale_support')
    },
    {
      element: "Description",
      englishOriginal: "Specs focused",
      frenchTranscreation: "Emotion & Matière focused",
      rationale: t('rationale_desc')
    }
  ];

  return (
    <section className="bg-white py-16 border-t border-gray-200">
      <div className="container mx-auto px-6">
        <div className="mb-10 text-center">
            <h2 className="text-3xl font-serif text-frenchNavy mb-4">{t('table_title')}</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">{t('table_subtitle')}</p>
        </div>
        
        <div className="overflow-x-auto shadow-lg rounded-lg border border-gray-100">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-frenchNavy text-white text-sm uppercase tracking-wider">
                <th className="p-4 font-medium w-1/5">{t('table_col_element')}</th>
                <th className="p-4 font-medium bg-gray-800 w-1/5">{t('table_col_original')}</th>
                <th className="p-4 font-medium bg-mutedGold text-frenchNavy w-1/5">{t('table_col_french')}</th>
                <th className="p-4 font-medium w-2/5">{t('table_col_rationale')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {strategies.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-bold text-frenchNavy">{row.element}</td>
                  <td className="p-4 text-gray-500 italic">"{row.englishOriginal}"</td>
                  <td className="p-4 font-medium text-frenchNavy bg-yellow-50/50">"{row.frenchTranscreation}"</td>
                  <td className="p-4 text-gray-600 leading-relaxed text-xs md:text-sm border-l border-gray-100">{row.rationale}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default StrategyTable;