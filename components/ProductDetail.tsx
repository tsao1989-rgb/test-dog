import React, { useState } from 'react';
import { Button } from './ui/Button';
import { Star, Check, Minus, Plus } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface ProductDetailProps {
   productId?: string | null;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ productId }) => {
  // Mock data - in a real app, fetch based on productId
  const [quantity, setQuantity] = useState(1);
  const [subType, setSubType] = useState<'sub' | 'once'>('sub');
  const { t, formatPrice } = useLanguage();

  const thumbnails = [
    "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=400&auto=format&fit=crop", // Dog hero
    "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=400&auto=format&fit=crop", // Bundle
    "https://images.unsplash.com/photo-1597843786271-10512642ce74?q=80&w=400&auto=format&fit=crop", // Texture
    "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?q=80&w=400&auto=format&fit=crop"  // Powder
  ];

  return (
    <div className="animate-fadeIn pt-28 pb-20">
       <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
             
             {/* Gallery */}
             <div className="w-full md:w-1/2">
                <div className="aspect-square bg-stone-100 overflow-hidden mb-4">
                   <img src="https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=2524&auto=format&fit=crop" className="w-full h-full object-cover" />
                </div>
                <div className="grid grid-cols-4 gap-4">
                   {thumbnails.map((src, i) => (
                      <div key={i} className="aspect-square bg-stone-100 cursor-pointer hover:opacity-80 transition-opacity">
                         <img src={src} className="w-full h-full object-cover" alt={`Thumbnail ${i+1}`} />
                      </div>
                   ))}
                </div>
             </div>

             {/* Info */}
             <div className="w-full md:w-1/2 flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                   <div className="flex text-muted-gold"><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /></div>
                   <span className="text-sm text-stone-500 underline">124 Reviews</span>
                </div>
                
                <h1 className="text-4xl lg:text-5xl font-serif text-text mb-4">{t('Mobility Harmony Chews')}</h1>
                <p className="text-xl text-stone-500 font-light mb-8">{t('Fluid movement for aging joints and active spirits.')}</p>
                
                <div className="bg-stone-50 p-6 rounded-sm mb-8">
                   <div 
                     className={`flex justify-between items-center p-4 border border-stone-200 cursor-pointer bg-white mb-3 ${subType === 'sub' ? 'ring-1 ring-muted-gold border-muted-gold' : ''}`}
                     onClick={() => setSubType('sub')}
                   >
                      <div className="flex items-center gap-3">
                         <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${subType === 'sub' ? 'border-muted-gold' : 'border-stone-300'}`}>
                            {subType === 'sub' && <div className="w-2.5 h-2.5 rounded-full bg-muted-gold"></div>}
                         </div>
                         <div>
                            <span className="block font-medium">{t('Subscribe & Save 15%')}</span>
                            <span className="text-xs text-stone-500">{t('Every 30 days')}</span>
                         </div>
                      </div>
                      <span className="font-medium">{formatPrice(49.30)}</span>
                   </div>
                   
                   <div 
                     className={`flex justify-between items-center p-4 border border-stone-200 cursor-pointer bg-white ${subType === 'once' ? 'ring-1 ring-muted-gold border-muted-gold' : ''}`}
                     onClick={() => setSubType('once')}
                   >
                      <div className="flex items-center gap-3">
                         <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${subType === 'once' ? 'border-muted-gold' : 'border-stone-300'}`}>
                            {subType === 'once' && <div className="w-2.5 h-2.5 rounded-full bg-muted-gold"></div>}
                         </div>
                         <span className="block font-medium">{t('One-time purchase')}</span>
                      </div>
                      <span className="font-medium">{formatPrice(58.00)}</span>
                   </div>
                </div>

                <div className="flex gap-4 mb-8">
                   <div className="flex items-center border border-stone-300 h-12">
                      <button className="px-4 h-full hover:bg-stone-50" onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={16} /></button>
                      <span className="px-4 font-medium">{quantity}</span>
                      <button className="px-4 h-full hover:bg-stone-50" onClick={() => setQuantity(quantity + 1)}><Plus size={16} /></button>
                   </div>
                   <Button className="flex-grow h-12">
                     {t('Add to Cart')} - {subType === 'sub' ? formatPrice(49.30 * quantity) : formatPrice(58.00 * quantity)}
                   </Button>
                </div>

                <div className="space-y-6 border-t border-stone-200 pt-8">
                   <div>
                      <h3 className="font-serif text-lg mb-3">Description</h3>
                      <p className="text-stone-500 leading-relaxed">
                         {t('Restore the joy of movement. These chews gently support joint lubrication and reduce inflammation.')}
                      </p>
                   </div>
                   <div>
                      <h3 className="font-serif text-lg mb-3">{t('Key Actives')}</h3>
                      <ul className="grid grid-cols-2 gap-2 text-sm text-stone-600">
                         <li className="flex items-center gap-2"><Check size={14} className="text-forest-green" /> {t('Green Lipped Mussel')}</li>
                         <li className="flex items-center gap-2"><Check size={14} className="text-forest-green" /> {t('Turmeric Curcumin')}</li>
                         <li className="flex items-center gap-2"><Check size={14} className="text-forest-green" /> {t('Glucosamine HCL')}</li>
                         <li className="flex items-center gap-2"><Check size={14} className="text-forest-green" /> {t('Organic Hemp')}</li>
                      </ul>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};

export default ProductDetail;