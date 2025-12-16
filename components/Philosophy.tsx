import React from 'react';
import { useLanguage } from '../LanguageContext';

const Philosophy: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="animate-fadeIn pt-20">
       <div className="bg-forest-green text-white py-24 px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-serif mb-6">{t('Our Philosophy')}</h1>
          <p className="text-xl font-light text-stone-300 max-w-2xl mx-auto">
             {t('Where ancient wisdom meets modern veterinary science.')}
          </p>
       </div>
       
       <div className="max-w-4xl mx-auto px-6 py-20 space-y-24">
          <section>
             <h2 className="text-3xl font-serif text-text mb-6">{t('The Science of Kaizen')}</h2>
             <p className="text-stone-500 leading-loose text-lg">
                {t('At ZenPet, we believe in "Kaizen"...')}
             </p>
          </section>

          <section>
             <h2 className="text-3xl font-serif text-text mb-6">{t('Transparent Sourcing')}</h2>
             <p className="text-stone-500 leading-loose text-lg">
                {t('Trust begins at the source. We trace every botanical back to its origin. Our Green Lipped Mussels are sustainably harvested from the pristine waters of New Zealand. Our Salmon Oil comes from wild-caught Alaskan salmon, ensuring low heavy metals and high Omega-3 potency. We publish Certificates of Analysis for every batch, so you know exactly what you are feeding your companion.')}
             </p>
          </section>

          <section>
             <h2 className="text-3xl font-serif text-text mb-6">{t('Sustainability')}</h2>
             <p className="text-stone-500 leading-loose text-lg">
                We are guardians of the earth as much as we are guardians of our pets. Our packaging is 100% recyclable and made from post-consumer recycled materials. We partner with carbon-neutral shipping providers to minimize our pawprint on the planet.
             </p>
          </section>
       </div>
    </div>
  );
};

export default Philosophy;