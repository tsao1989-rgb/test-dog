import React from 'react';
import { Check, Star, Plus } from 'lucide-react';
import { Button } from './ui/Button';
import { useLanguage } from '../LanguageContext';

interface Bundle {
  id: string;
  title: string;
  price: number;
  originalPrice: number;
  description: string;
  image: string;
  benefits: string[];
  for: 'Dog' | 'Cat' | 'All';
  rating: number;
  reviews: number;
}

interface BundlesProps {
  onProductClick?: (id: string) => void;
}

const Bundles: React.FC<BundlesProps> = ({ onProductClick }) => {
  const { t, formatPrice } = useLanguage();

  const bundles: Bundle[] = [
    {
      id: 'dog-mobility',
      title: t("The Mobility Bundle"),
      price: 76,
      originalPrice: 95,
      description: t("Restore the joy of movement. These chews gently support joint lubrication and reduce inflammation."),
      image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=2688&auto=format&fit=crop",
      benefits: [t("Restores Joint Flexibility"), t("Reduces Inflammation")],
      for: "Dog",
      rating: 5.0,
      reviews: 124
    },
    {
      id: 'cat-harmony',
      title: t("The Feline Harmony Ritual"),
      price: 130,
      originalPrice: 155,
      description: t("The Feline Harmony Ritual"),
      image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2654&auto=format&fit=crop",
      benefits: ["Renal Support", "Hairball Control", "Silky Coat"],
      for: "Cat",
      rating: 4.9,
      reviews: 86
    },
    {
      id: 'dog-gut',
      title: t("The Gut Health Trio"),
      price: 63,
      originalPrice: 80,
      description: t("Digestive tranquility from the inside out."),
      image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=2698&auto=format&fit=crop",
      benefits: ["Optimizes Nutrient Absorption", "Firms Stool", "Reduces Gas"],
      for: "Dog",
      rating: 4.8,
      reviews: 215
    },
    {
      id: 'senior-vitality',
      title: t("The Senior Vitality Set"),
      price: 145,
      originalPrice: 180,
      description: t("The Senior Vitality Set"),
      image: "https://images.unsplash.com/photo-1544568100-847a948585b9?q=80&w=2574&auto=format&fit=crop",
      benefits: ["Cognitive Support", "Heart Health", "Immune Defense"],
      for: "All",
      rating: 5.0,
      reviews: 342
    }
  ];

  return (
    <div className="animate-fadeIn">
      {/* Hero */}
      <section className="bg-forest-green text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-muted-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
            {t('Curated Rituals')}
          </span>
          <h1 className="text-4xl md:text-6xl font-serif mb-6">
            {t('Better Together')}
          </h1>
          <p className="text-stone-300 max-w-2xl mx-auto leading-relaxed text-lg font-light">
            {t('Our bundles are scientifically paired to work synergistically.')}
          </p>
        </div>
      </section>

      {/* Bundles Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 gap-16">
          {bundles.map((bundle, index) => (
            <div key={bundle.id} className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-16 items-center`}>
              
              {/* Image Side */}
              <div 
                  className="w-full md:w-1/2 relative group cursor-pointer"
                  onClick={() => onProductClick && onProductClick(bundle.id)}
               >
                 <div className="aspect-[4/3] overflow-hidden bg-stone-200">
                    <img 
                      src={bundle.image} 
                      alt={bundle.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                 </div>
                 <div className="absolute top-4 left-4 bg-muted-gold text-white text-xs tracking-widest uppercase px-3 py-1">
                    {t('Save 20%')}
                  </div>
              </div>

              {/* Content Side */}
              <div className="w-full md:w-1/2 flex flex-col items-start text-start">
                <span className="text-xs font-bold text-muted-gold uppercase tracking-wider mb-2">
                  For {bundle.for === 'All' ? 'Dogs & Cats' : `${bundle.for}s`}
                </span>
                
                <h2 
                  className="text-3xl font-serif text-text mb-2 cursor-pointer hover:text-muted-gold transition-colors"
                  onClick={() => onProductClick && onProductClick(bundle.id)}
                >
                  {bundle.title}
                </h2>
                
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                       <Star key={i} size={14} className={`${i < Math.floor(bundle.rating) ? 'fill-muted-gold text-muted-gold' : 'text-stone-300'}`} />
                    ))}
                  </div>
                  <span className="text-xs text-stone-500">({bundle.reviews} Reviews)</span>
                </div>

                <p className="text-stone-500 leading-relaxed mb-6">
                  {bundle.description}
                </p>

                <div className="mb-8 space-y-2">
                  {bundle.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-forest-green/10 flex items-center justify-center">
                        <Check size={12} className="text-forest-green" />
                      </div>
                      <span className="text-sm text-text font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-4 w-full sm:w-auto">
                   <div className="flex flex-col">
                      <span className="text-2xl font-serif text-text">{formatPrice(bundle.price)}</span>
                      <span className="text-sm text-stone-400 line-through decoration-stone-400">{formatPrice(bundle.originalPrice)}</span>
                   </div>
                   <Button className="flex-grow sm:flex-grow-0">{t('Add Ritual to Cart')}</Button>
                </div>
                
                <div className="mt-4 flex items-center gap-1 text-xs text-muted-gold/80 hover:text-muted-gold transition-colors cursor-pointer">
                  <Plus size={10} />
                  <span>{t('Subscribe & Save an extra 10%')}</span>
                </div>

              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Bundles;