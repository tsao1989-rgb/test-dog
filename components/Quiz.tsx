import React, { useState } from 'react';
import { Button } from './ui/Button';
import { ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface QuizProps {
  onProductClick?: (id: string) => void;
}

const Quiz: React.FC<QuizProps> = ({ onProductClick }) => {
  const [step, setStep] = useState(1);
  const { t, formatPrice } = useLanguage();

  return (
    <div className="animate-fadeIn pt-20 min-h-screen bg-[#FDFBF7] flex flex-col">
       <div className="w-full h-1 bg-stone-200">
          <div className="h-full bg-muted-gold transition-all duration-500" style={{ width: `${step * 25}%` }}></div>
       </div>
       
       <div className="flex-grow flex items-center justify-center p-6">
          <div className="max-w-2xl w-full text-center">
             
             {step === 1 && (
               <div className="animate-fadeUp">
                  <span className="text-xs font-bold uppercase tracking-widest text-muted-gold mb-4 block">{t('Question 1 of 4')}</span>
                  <h2 className="text-3xl md:text-4xl font-serif text-text mb-12">{t('Who are we formulating for today?')}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <button onClick={() => setStep(2)} className="group p-8 border-2 border-stone-200 hover:border-muted-gold bg-white transition-all text-left">
                        <div className="w-12 h-12 bg-stone-100 rounded-full mb-4 flex items-center justify-center text-2xl group-hover:bg-muted-gold group-hover:text-white transition-colors">🐕</div>
                        <h3 className="font-serif text-xl mb-2">{t('My Dog')}</h3>
                        <p className="text-sm text-stone-500">{t('Loyal companion')}</p>
                     </button>
                     <button onClick={() => setStep(2)} className="group p-8 border-2 border-stone-200 hover:border-muted-gold bg-white transition-all text-left">
                        <div className="w-12 h-12 bg-stone-100 rounded-full mb-4 flex items-center justify-center text-2xl group-hover:bg-muted-gold group-hover:text-white transition-colors">🐈</div>
                        <h3 className="font-serif text-xl mb-2">{t('My Cat')}</h3>
                        <p className="text-sm text-stone-500">{t('Independent spirit')}</p>
                     </button>
                  </div>
               </div>
             )}

             {step === 2 && (
               <div className="animate-fadeUp">
                  <span className="text-xs font-bold uppercase tracking-widest text-muted-gold mb-4 block">{t('Question 2 of 4')}</span>
                  <h2 className="text-3xl md:text-4xl font-serif text-text mb-12">{t('How old is your companion?')}</h2>
                  <div className="space-y-4">
                     {[t('Puppy / Kitten (< 1 year)'), t('Adult (1 - 7 years)'), t('Senior (7+ years)')].map((age) => (
                        <button key={age} onClick={() => setStep(3)} className="w-full p-4 border border-stone-200 hover:border-muted-gold hover:bg-stone-50 bg-white text-left font-medium transition-all">
                           {age}
                        </button>
                     ))}
                  </div>
                  <button onClick={() => setStep(1)} className="mt-8 text-sm text-stone-400 hover:text-text">{t('Back')}</button>
               </div>
             )}

             {step >= 3 && (
               <div className="animate-fadeUp">
                  <div className="mb-8">
                     <div className="w-16 h-16 bg-forest-green text-white rounded-full flex items-center justify-center mx-auto mb-6">
                        <Check size={32} />
                     </div>
                     <h2 className="text-3xl font-serif text-text mb-4">{t("We've found a match.")}</h2>
                     <p className="text-stone-500">{t("Based on your inputs, we recommend starting with a foundation of joint support.")}</p>
                  </div>
                  <div className="bg-white p-6 border border-stone-200 max-w-sm mx-auto mb-8 text-left">
                     <div className="aspect-square bg-stone-100 mb-4 overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1544568100-847a948585b9?q=80&w=2574&auto=format&fit=crop" className="w-full h-full object-cover" />
                     </div>
                     <h3 className="font-serif text-xl">{t('The Senior Vitality Set')}</h3>
                     <p className="text-muted-gold font-medium mt-1">{formatPrice(145.00)}</p>
                  </div>
                  <Button onClick={() => onProductClick && onProductClick('senior-vitality')}>{t('View Full Recommendation')}</Button>
               </div>
             )}

          </div>
       </div>
    </div>
  );
};

export default Quiz;