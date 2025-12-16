import React, { useState } from 'react';
import { Button } from './ui/Button';
import { useLanguage } from '../LanguageContext';

const GiftCards: React.FC = () => {
  const [amount, setAmount] = useState(100);
  const { t, formatPrice } = useLanguage();

  return (
    <div className="animate-fadeIn pt-32 pb-24 bg-background">
       <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-1/2">
             <div className="aspect-[1.6/1] bg-stone-800 rounded-sm p-8 md:p-12 flex flex-col justify-between text-white shadow-2xl relative overflow-hidden">
                <div className="absolute -right-12 -top-12 w-48 h-48 bg-muted-gold/20 rounded-full blur-3xl"></div>
                <div className="relative z-10">
                   <h3 className="font-serif text-3xl tracking-wide">ZENPET.</h3>
                   <p className="text-stone-400 text-sm mt-2">{t('Gift Card')}</p>
                </div>
                <div className="relative z-10 text-right">
                   <span className="text-4xl font-light">{formatPrice(amount)}</span>
                </div>
             </div>
          </div>
          
          <div className="w-full md:w-1/2">
             <h1 className="font-serif text-4xl text-text mb-4">{t('The Gift of Wellness')}</h1>
             <p className="text-stone-500 mb-8 leading-relaxed">
                {t('Give the gift of choice.')}
             </p>
             
             <div className="space-y-6">
                <div>
                   <label className="block text-xs uppercase tracking-wider text-stone-500 mb-3">{t('Select Amount')}</label>
                   <div className="flex gap-4">
                      {[50, 100, 200, 500].map((val) => (
                         <button 
                           key={val}
                           onClick={() => setAmount(val)}
                           className={`px-6 py-3 border ${amount === val ? 'border-muted-gold bg-stone-50 text-muted-gold' : 'border-stone-200 text-stone-600 hover:border-stone-300'} transition-all`}
                         >
                            {formatPrice(val)}
                         </button>
                      ))}
                   </div>
                </div>
                
                <Button className="w-full md:w-auto">{t('Purchase Gift Card')}</Button>
             </div>
          </div>
       </div>
    </div>
  );
};

export default GiftCards;