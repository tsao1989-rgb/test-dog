import React from 'react';
import { useLanguage } from '../LanguageContext';

const Legal: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="animate-fadeIn pt-32 pb-24 max-w-3xl mx-auto px-6">
       <h1 className="text-3xl font-serif mb-12">{t('Terms & Privacy Policy')}</h1>
       
       <div className="space-y-8 text-stone-500 text-sm leading-relaxed">
          <p><strong>{t('Last Updated: October 2023')}</strong></p>
          
          <p>
             {t('Welcome to ZENPET NUTRITION.')}
          </p>
          
          <h3 className="text-lg font-serif text-text mt-8 mb-4">1. Privacy of Data</h3>
          <p>
             We respect your privacy. Any personal information collected during your visit (including name, address, and payment details) is used solely for the purpose of fulfilling your order and improving your experience. We do not sell your data to third parties.
          </p>

          <h3 className="text-lg font-serif text-text mt-8 mb-4">2. Product Disclaimer</h3>
          <p>
             The statements made regarding these products have not been evaluated by the Food and Drug Administration. The efficacy of these products has not been confirmed by FDA-approved research. These products are not intended to diagnose, treat, cure or prevent any disease.
          </p>
          
          <h3 className="text-lg font-serif text-text mt-8 mb-4">3. Returns & Refunds</h3>
          <p>
             If you are not satisfied with your purchase, you may return unopened items within 30 days of delivery for a full refund. Please contact our support team to initiate a return.
          </p>
       </div>
    </div>
  );
};

export default Legal;