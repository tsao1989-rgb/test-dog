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

interface ShopCatsProps {
  onProductClick?: (id: string) => void;
}

const ShopCats: React.FC<ShopCatsProps> = ({ onProductClick }) => {
  const { t, formatPrice } = useLanguage();

  const products: Product[] = [
    {
      id: 'kidney',
      name: t('Kidney Purify Elixir'),
      tagline: t('Protective hydration for delicate renal systems.'),
      price: 54,
      description: t('Protective hydration for delicate renal systems.'),
      ingredients: ['Cranberry Extract', 'D-Mannose', 'Marshmallow Root'],
      image: 'https://images.unsplash.com/photo-1548802673-380ab8ebc7b7?q=80&w=2535&auto=format&fit=crop'
    },
    {
      id: 'digestion',
      name: t('Velvet Digestion Powder'),
      tagline: t('Smooth transit for a comfortable gut.'),
      price: 46,
      description: t('Smooth transit for a comfortable gut.'),
      ingredients: ['Psyllium Husk', 'Slippery Elm Bark', 'Probiotic Blend'],
      image: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2670&auto=format&fit=crop'
    },
    {
      id: 'coat',
      name: t('Silk Coat Omega Oil'),
      tagline: t('Radiant luster for the sophisticated feline.'),
      price: 52,
      description: t('Radiant luster for the sophisticated feline.'),
      ingredients: ['Wild Alaskan Salmon Oil', 'Antarctic Krill Oil', 'Biotin'],
      image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=2670&auto=format&fit=crop'
    },
    {
      id: 'weight',
      name: t('Lean Metabolism Chews'),
      tagline: t('Graceful energy for the indoor lifestyle.'),
      price: 49,
      description: t('Graceful energy for the indoor lifestyle.'),
      ingredients: ['L-Carnitine', 'White Kidney Bean Extract', 'Lean Protein Isolate'],
      image: 'https://images.unsplash.com/photo-1492370284958-c20b15c692d2?q=80&w=2669&auto=format&fit=crop'
    },
    {
      id: 'bundle',
      name: t('The Feline Harmony Ritual'),
      tagline: t('The Feline Harmony Ritual'),
      price: 130,
      description: t('The Feline Harmony Ritual'),
      ingredients: ['Complete System', 'Renal Support', 'Digestive Ease'],
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2654&auto=format&fit=crop',
      isBundle: true
    }
  ];

  return (
    <div className="animate-fadeIn">
      {/* Header Section */}
      <section className="bg-stone-100 py-16 md:py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-muted-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
            {t('The Feline Collection')}
          </span>
          <h1 className="text-4xl md:text-5xl font-serif text-text mb-6">
            {t('Purity, Balance, and')}<br />{t('Quiet Grace')}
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

export default ShopCats;