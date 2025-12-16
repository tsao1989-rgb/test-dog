import React from 'react';
import { Star, Check } from 'lucide-react';
import { Button } from './ui/Button';
import { useLanguage } from '../LanguageContext';

interface ProductCardProps {
  title: string;
  price: number;
  image: string;
  reviews: number;
  onClick?: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ title, price, image, reviews, onClick }) => {
  const { formatPrice } = useLanguage();

  return (
    <div className="flex flex-col group cursor-pointer" onClick={onClick}>
      {/* Image Area */}
      <div className="relative aspect-[4/5] bg-stone-100 overflow-hidden mb-6">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Quick Add Overlay */}
        <div className="absolute bottom-0 left-0 w-full translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <Button variant="secondary" className="w-full rounded-none py-4 text-sm uppercase tracking-widest">
            Add to Cart
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col space-y-2">
        <div className="flex items-center gap-1">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} className="text-muted-gold fill-muted-gold" />
            ))}
          </div>
          <span className="text-xs text-stone-500 ms-2">({reviews})</span>
        </div>
        
        <h3 className="font-serif text-xl text-text group-hover:text-muted-gold transition-colors">{title}</h3>
        
        {/* Subscription UI */}
        <div className="mt-4 border border-stone-200 rounded p-0 overflow-hidden">
            {/* Option 1: Subscribe (Active) */}
            <div className="flex items-center justify-between p-3 bg-stone-50 border-b border-stone-200">
                <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full border border-muted-gold flex items-center justify-center bg-white">
                        <div className="w-2.5 h-2.5 rounded-full bg-muted-gold"></div>
                    </div>
                    <div className="flex flex-col text-start">
                        <span className="text-sm font-medium text-text">Subscribe & Save</span>
                        <span className="text-xs text-forest-green">Every 30 days</span>
                    </div>
                </div>
                <span className="font-medium text-text">{formatPrice(price)}</span>
            </div>
             {/* Option 2: One-time */}
             <div className="flex items-center justify-between p-3 bg-white opacity-60 hover:opacity-100 transition-opacity">
                <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full border border-stone-300"></div>
                    <span className="text-sm text-text">One-time purchase</span>
                </div>
                <span className="text-sm text-stone-500">{formatPrice(price * 1.15)}</span>
            </div>
        </div>
      </div>
    </div>
  );
};

interface FeaturedBundlesProps {
   onProductClick?: (id?: string) => void;
}

const FeaturedBundles: React.FC<FeaturedBundlesProps> = ({ onProductClick }) => {
  const bundles = [
    {
      id: 'mobility',
      title: "The Mobility Bundle",
      price: 76,
      reviews: 124,
      image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=2688&auto=format&fit=crop"
    },
    {
      id: 'gut',
      title: "The Gut Health Trio",
      price: 63,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=2698&auto=format&fit=crop"
    },
    {
      id: 'coat',
      title: "The Radiant Coat Kit",
      price: 54,
      reviews: 215,
      image: "https://images.unsplash.com/photo-1597843786271-10512642ce74?q=80&w=2565&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-serif text-text mb-4">Essential Daily Rituals</h2>
        <div className="h-1 w-20 bg-muted-gold mx-auto"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
        {bundles.map((bundle, index) => (
          <ProductCard 
             key={index} 
             {...bundle} 
             onClick={() => onProductClick && onProductClick(bundle.id)}
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturedBundles;