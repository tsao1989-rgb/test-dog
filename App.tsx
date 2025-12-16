import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import CategorySplit from './components/CategorySplit';
import FeaturedBundles from './components/FeaturedBundles';
import SocialProof from './components/SocialProof';
import Footer from './components/Footer';
import ShopDogs from './components/ShopDogs';
import ShopCats from './components/ShopCats';
import Bundles from './components/Bundles';
import HealthHub from './components/HealthHub';
import Cart from './components/Cart';
import Account from './components/Account';
import Search from './components/Search';
import Quiz from './components/Quiz';
import ProductDetail from './components/ProductDetail';
import Philosophy from './components/Philosophy';
import Legal from './components/Legal';
import Performance from './components/Performance';
import GiftCards from './components/GiftCards';

import { LanguageProvider } from './LanguageContext';

type ViewState = 
  | 'home' | 'shop-dogs' | 'shop-cats' | 'bundles' | 'health-hub' 
  | 'cart' | 'account' | 'search' | 'quiz' | 'product' 
  | 'philosophy' | 'legal' | 'gift-cards' | 'performance';

const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const navigateTo = (view: ViewState) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  const handleProductClick = (id?: string) => {
    setSelectedProductId(id || null);
    navigateTo('product');
  };

  return (
    <div className="min-h-screen flex flex-col w-full overflow-x-hidden bg-background">
      <Header 
        onNavigateHome={() => navigateTo('home')} 
        onNavigateShopDogs={() => navigateTo('shop-dogs')}
        onNavigateShopCats={() => navigateTo('shop-cats')}
        onNavigateBundles={() => navigateTo('bundles')}
        onNavigateHealthHub={() => navigateTo('health-hub')}
        onNavigateCart={() => navigateTo('cart')}
        onNavigateAccount={() => navigateTo('account')}
        onNavigateSearch={() => navigateTo('search')}
      />
      <main className="flex-grow">
        {currentView === 'home' && (
          <>
            <Hero 
              onQuizStart={() => navigateTo('quiz')} 
              onExplore={() => navigateTo('shop-dogs')} 
            />
            <TrustBar onNavigatePhilosophy={() => navigateTo('philosophy')} />
            <CategorySplit 
              onShopDogsClick={() => navigateTo('shop-dogs')} 
              onShopCatsClick={() => navigateTo('shop-cats')}
            />
            <FeaturedBundles onProductClick={handleProductClick} />
            <SocialProof />
          </>
        )}
        {currentView === 'shop-dogs' && <ShopDogs onProductClick={handleProductClick} />}
        {currentView === 'shop-cats' && <ShopCats onProductClick={handleProductClick} />}
        {currentView === 'bundles' && <Bundles onProductClick={handleProductClick} />}
        {currentView === 'health-hub' && <HealthHub />}
        
        {currentView === 'cart' && <Cart onNavigateHome={() => navigateTo('home')} />}
        {currentView === 'account' && <Account />}
        {currentView === 'search' && <Search onProductClick={handleProductClick} />}
        {currentView === 'quiz' && <Quiz onProductClick={handleProductClick} />}
        {currentView === 'product' && <ProductDetail productId={selectedProductId} />}
        {currentView === 'philosophy' && <Philosophy />}
        {currentView === 'legal' && <Legal />}
        {currentView === 'performance' && <Performance />}
        {currentView === 'gift-cards' && <GiftCards />}
      </main>
      <Footer 
        onNavigateShopDogs={() => navigateTo('shop-dogs')}
        onNavigateShopCats={() => navigateTo('shop-cats')}
        onNavigateBundles={() => navigateTo('bundles')}
        onNavigateHealthHub={() => navigateTo('health-hub')}
        onNavigatePhilosophy={() => navigateTo('philosophy')}
        onNavigateLegal={() => navigateTo('legal')}
        onNavigatePerformance={() => navigateTo('performance')}
        onNavigateGiftCards={() => navigateTo('gift-cards')}
      />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;