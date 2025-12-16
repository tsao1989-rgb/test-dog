import React from 'react';
import { Button } from './ui/Button';
import { useLanguage } from '../LanguageContext';

const Performance: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="animate-fadeIn min-h-screen bg-stone-900 flex items-center justify-center relative overflow-hidden">
       {/* Abstract Background */}
       <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1534068590799-09895a701e3e?q=80&w=2600&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
       </div>

       <div className="relative z-10 text-center px-6 max-w-4xl">
          <span className="text-muted-gold text-xs font-bold tracking-[0.3em] uppercase mb-6 block">{t('Coming Soon')}</span>
          <h1 className="text-4xl md:text-7xl font-serif text-white mb-8">
             ZENPET <span className="italic font-light">Performance</span>
          </h1>
          <p className="text-stone-400 text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto">
             {t("Elite nutritional engineering for the world's most majestic athletes.")}
          </p>
          
          <div className="flex justify-center">
             <form className="flex border border-stone-700 p-1" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder={t("Request Early Access")} className="bg-transparent text-white px-4 py-3 outline-none placeholder-stone-500 w-64" />
                <button type="submit" className="bg-white text-black px-6 py-3 text-xs uppercase tracking-widest font-bold hover:bg-stone-200 transition-colors">{t('Notify Me')}</button>
             </form>
          </div>
       </div>
    </div>
  );
};

export default Performance;