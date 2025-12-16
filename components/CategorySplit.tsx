import React from 'react';
import { Button } from './ui/Button';
import { useLanguage } from '../LanguageContext';

interface CategorySplitProps {
  onShopDogsClick?: () => void;
  onShopCatsClick?: () => void;
}

const CategorySplit: React.FC<CategorySplitProps> = ({ onShopDogsClick, onShopCatsClick }) => {
  const { t } = useLanguage();

  return (
    <section className="w-full flex flex-col md:flex-row h-auto md:h-[700px]">
      {/* Dog Column */}
      <div className="w-full md:w-1/2 relative group overflow-hidden h-[500px] md:h-full">
        <img 
          src="https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?q=80&w=1988&auto=format&fit=crop" 
          alt="Noble Dog Portrait" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500"></div>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 z-10">
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-4 drop-shadow-md">
            {t('For Dogs')}
          </h2>
          <p className="text-stone-200 text-sm md:text-base tracking-widest uppercase mb-8 opacity-90">
            {t('Joints, Skin & Vitality')}
          </p>
          <Button 
            variant="outline" 
            className="text-white border-white hover:bg-white hover:text-text hover:border-white"
            onClick={onShopDogsClick}
          >
            {t('Shop Dog Solutions')}
          </Button>
        </div>
      </div>

      {/* Cat Column */}
      <div className="w-full md:w-1/2 relative group overflow-hidden h-[500px] md:h-full border-t-4 md:border-t-0 md:border-s-4 border-white">
        <img 
          src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2654&auto=format&fit=crop" 
          alt="Graceful Cat Portrait" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500"></div>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 z-10">
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-4 drop-shadow-md">
            {t('For Cats')}
          </h2>
          <p className="text-stone-200 text-sm md:text-base tracking-widest uppercase mb-8 opacity-90">
            {t('Gut, Kidney & Coat')}
          </p>
          <Button 
            variant="outline" 
            className="text-white border-white hover:bg-white hover:text-text hover:border-white"
            onClick={onShopCatsClick}
          >
            {t('Shop Cat Solutions')}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CategorySplit;