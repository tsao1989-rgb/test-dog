import React from 'react';
import { Star, Check, Plus } from 'lucide-react';
import { Button } from './ui/Button';
import { useLanguage } from '../LanguageContext';

interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  description: string;
  ingredients: string[];
  image: string;
  isBundle?: boolean;
}

interface ShopDogsProps {
  onProductClick?: (id: string) => void;
}

const ShopDogs: React.FC<ShopDogsProps> = ({ onProductClick }) => {
  const { t, formatPrice } = useLanguage();

  const products: Product[] = [
    {
      id: 'mobility',
      name: t('Mobility Harmony Chews'),
      tagline: t('Fluid movement for aging joints and active spirits.'),
      price: 58,
      description: t('Restore the joy of movement. These chews gently support joint lubrication and reduce inflammation.'),
      ingredients: [t('Green Lipped Mussel'), t('Turmeric Curcumin'), t('Glucosamine HCL')],
      image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=2524&auto=format&fit=crop'
    },
    {
      id: 'gut',
      name: t('Gut Balance Powder'),
      tagline: t('Digestive tranquility from the inside out.'),
      price: 45,
      description: t('Digestive tranquility from the inside out.'),
      ingredients: ['Organic Pumpkin', 'Prebiotic Inulin', '5-Strain Probiotics'],
      image: 'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?q=80&w=2576&auto=format&fit=crop'
    },
    {
      id: 'skin',
      name: t('Radiance Omega Elixir'),
      tagline: t('Lustrous coat and soothed skin in every drop.'),
      price: 52,
      description: t('Lustrous coat and soothed skin in every drop.'),
      ingredients: ['Wild Alaskan Salmon Oil', 'Biotin', 'Vitamin E'],
      image: 'https://images.unsplash.com/photo-1529429612779-c8e40df2f5ce?q=80&w=2574&auto=format&fit=crop'
    },
    {
      id: 'calm',
      name: t('Zen Serenity Soft Chews'),
      tagline: t('Peaceful composure for anxious moments.'),
      price: 48,
      description: t('Peaceful composure for anxious moments.'),
      ingredients: ['Organic Hemp Seed', 'Chamomile', 'L-Theanine'],
      image: 'https://images.unsplash.com/photo-1541364983171-a8ba01e95cfc?q=80&w=2574&auto=format&fit=crop'
    },
    {
      id: 'bundle',
      name: t('The Total Vitality Ritual'),
      tagline: t('The complete foundation for a long, harmonious life.'),
      price: 135,
      description: t('The Total Vitality Ritual'),
      ingredients: ['Complete System', 'Holistic Care', 'Daily Ritual'],
      image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=2688&auto=format&fit=crop',
      isBundle: true
    }
  ];

  return (
    <div className="animate-fadeIn">
      {/* Header Section */}
      <section className="bg-stone-100 py-16 md:py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-muted-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
            {t('The Canine Collection')}
          </span>
          <h1 className="text-4xl md:text-5xl font-serif text-text mb-6">
            {t('Refined Nutrition for')}<br />{t('Every Stage of Life')}
          </h1>
          <p className="text-stone-500 max-w-2xl mx-auto leading-relaxed text-lg font-light">
             {t("Pure ingredients and tailored nutrition for your companion's longevity.")}
          </p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {products.map((product) => (
            <div 
               key={product.id} 
               className="group flex flex-col h-full cursor-pointer"
               onClick={() => onProductClick && onProductClick(product.id)}
            >
              {/* Image Container */}
              <div className="relative aspect-square overflow-hidden bg-stone-200 mb-6">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {product.isBundle && (
                  <div className="absolute top-4 left-4 bg-muted-gold text-white text-xs tracking-widest uppercase px-3 py-1">
                    {t('Best Value')}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="flex flex-col flex-grow">
                <h3 className="font-serif text-2xl text-text mb-2 group-hover:text-muted-gold transition-colors">
                  {product.name}
                </h3>
                <p className="text-stone-400 italic font-serif text-sm mb-4">
                  "{product.tagline}"
                </p>
                <p className="text-stone-500 text-sm leading-relaxed mb-6 line-clamp-3">
                  {product.description}
                </p>

                {/* Ingredients */}
                <div className="mt-auto mb-6">
                  <span className="text-[10px] uppercase tracking-wider text-stone-400 block mb-2">{t('Key Actives')}</span>
                  <div className="flex flex-wrap gap-2">
                    {product.ingredients.map((ing, i) => (
                      <span key={i} className="inline-flex items-center text-xs text-forest-green bg-stone-100 px-2 py-1 rounded-sm border border-stone-200">
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer: Price & Add */}
                <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                  <span className="text-lg font-medium text-text">{formatPrice(product.price)}</span>
                  <Button variant="outline" size="sm" className="hover:bg-muted-gold hover:text-white hover:border-muted-gold">
                    {t('Add to Cart')}
                  </Button>
                </div>
                
                {/* Subscription Nudge */}
                <div className="mt-3 flex items-center gap-1 text-xs text-muted-gold/80 justify-center group-hover:text-muted-gold transition-colors cursor-pointer">
                  <Plus size={10} />
                  <span>{t('Subscribe & Save 15%')}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ShopDogs;