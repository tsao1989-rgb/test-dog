import React from 'react';
import { Button } from './ui/Button';
import { Minus, Plus, X, ArrowRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface CartProps {
  onNavigateHome: () => void;
}

const Cart: React.FC<CartProps> = ({ onNavigateHome }) => {
  const { t, formatPrice } = useLanguage();

  return (
    <div className="animate-fadeIn pt-24 pb-16 min-h-screen bg-stone-50">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="text-3xl font-serif text-text mb-8">{t('Your Rituals')}</h1>
        
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items */}
          <div className="flex-grow space-y-6">
             {/* Item 1 */}
            <div className="bg-white p-6 flex gap-6 items-center shadow-sm">
              <div className="w-24 h-24 bg-stone-100 flex-shrink-0">
                <img src="https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=2524&auto=format&fit=crop" className="w-full h-full object-cover" alt="Product" />
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-serif text-lg text-text">{t('Mobility Harmony Chews')}</h3>
                  <button className="text-stone-400 hover:text-red-500"><X size={18} /></button>
                </div>
                <p className="text-sm text-stone-500 mb-4">{t('Subscribe & Save')} ({t('Every 30 days')})</p>
                <div className="flex justify-between items-center">
                   <div className="flex items-center border border-stone-200">
                      <button className="px-3 py-1 hover:bg-stone-50"><Minus size={14} /></button>
                      <span className="px-3 text-sm">1</span>
                      <button className="px-3 py-1 hover:bg-stone-50"><Plus size={14} /></button>
                   </div>
                   <span className="font-medium text-text">{formatPrice(58.00)}</span>
                </div>
              </div>
            </div>

            {/* Item 2 */}
            <div className="bg-white p-6 flex gap-6 items-center shadow-sm">
              <div className="w-24 h-24 bg-stone-100 flex-shrink-0">
                <img src="https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=2670&auto=format&fit=crop" className="w-full h-full object-cover" alt="Product" />
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-serif text-lg text-text">{t('Silk Coat Omega Oil')}</h3>
                  <button className="text-stone-400 hover:text-red-500"><X size={18} /></button>
                </div>
                <p className="text-sm text-stone-500 mb-4">{t('One-time purchase')}</p>
                <div className="flex justify-between items-center">
                   <div className="flex items-center border border-stone-200">
                      <button className="px-3 py-1 hover:bg-stone-50"><Minus size={14} /></button>
                      <span className="px-3 text-sm">1</span>
                      <button className="px-3 py-1 hover:bg-stone-50"><Plus size={14} /></button>
                   </div>
                   <span className="font-medium text-text">{formatPrice(52.00)}</span>
                </div>
              </div>
            </div>
            
            <div onClick={onNavigateHome} className="inline-flex items-center gap-2 text-sm text-stone-500 hover:text-muted-gold cursor-pointer mt-4">
               <ArrowRight size={16} className="rotate-180" /> {t('Explore Collection')}
            </div>
          </div>

          {/* Summary */}
          <div className="w-full lg:w-96">
             <div className="bg-white p-8 shadow-sm sticky top-32">
                <h3 className="font-serif text-xl mb-6">{t('Order Summary')}</h3>
                <div className="space-y-4 mb-6 border-b border-stone-100 pb-6">
                   <div className="flex justify-between text-sm">
                      <span className="text-stone-500">{t('Subtotal')}</span>
                      <span>{formatPrice(110.00)}</span>
                   </div>
                   <div className="flex justify-between text-sm">
                      <span className="text-stone-500">{t('Shipping')}</span>
                      <span className="text-green-600">{t('Free')}</span>
                   </div>
                </div>
                <div className="flex justify-between text-lg font-medium mb-8">
                   <span>{t('Total')}</span>
                   <span>{formatPrice(110.00)}</span>
                </div>
                <Button className="w-full justify-between group">
                   {t('Checkout')} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Button>
                <p className="text-xs text-center text-stone-400 mt-4">
                   Secure checkout powered by Stripe
                </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;