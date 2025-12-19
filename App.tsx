import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import ProductPage from './components/ProductPage';
import HomeCollection from './components/HomeCollection';
import StrategyTable from './components/StrategyTable';
import DesignPhilosophy from './components/DesignPhilosophy';
import GDPRBanner from './components/GDPRBanner';
import ChatWidget from './components/ChatWidget';
import LanguageSwitcher from './components/LanguageSwitcher';
import CheckoutFlow from './components/CheckoutFlow';
import TrackingPage from './components/TrackingPage';
import Footer from './components/Footer';
import ShowroomLocator from './components/ShowroomLocator';
import ReviewsSection from './components/ReviewsSection';
import { LanguageProvider } from './contexts/LanguageContext';
import { CartProvider } from './contexts/CartContext';
import { ToastProvider } from './contexts/ToastContext';

type ViewState = 'home' | 'product' | 'philosophy' | 'tracking';

const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [selectedProductId, setSelectedProductId] = useState<number>(1);

  // Add a simple fade-in effect for the whole app
  useEffect(() => {
    document.body.classList.add('opacity-100', 'transition-opacity', 'duration-700');
    document.body.classList.remove('opacity-0');
  }, []);

  const handleProductSelect = (id: number) => {
    setSelectedProductId(id);
    setCurrentView('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Simple Router
  const renderView = () => {
    switch (currentView) {
        case 'product':
            return <ProductPage productId={selectedProductId} />;
        case 'philosophy':
            return <DesignPhilosophy />;
        case 'tracking':
            return <TrackingPage productId={selectedProductId} />;
        case 'home':
        default:
            return (
                <>
                    <Hero />
                    <TrustBar />
                    {/* O2O Section to bridge online/offline gap */}
                    <ShowroomLocator />
                    <HomeCollection onProductClick={handleProductSelect} />
                    {/* Social Proof for trust */}
                    <ReviewsSection />
                    <StrategyTable />
                </>
            );
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-mutedGold selection:text-white">
      <Header onNavigate={setCurrentView} currentView={currentView} />
      
      <main className="flex-grow">
        {renderView()}
      </main>
      
      <Footer />

      {/* Floating Elements */}
      <GDPRBanner />
      <ChatWidget onProductClick={handleProductSelect} />
      <LanguageSwitcher />
      <CheckoutFlow onNavigate={setCurrentView} />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <ToastProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </ToastProvider>
    </LanguageProvider>
  );
};

export default App;