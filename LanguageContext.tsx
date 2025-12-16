import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations } from './translations';

export type Language = 'en' | 'ar' | 'ja';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  formatPrice: (amount: number) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    if (language === 'en') return key;
    return translations[language]?.[key] || key;
  };

  const formatPrice = (amountInUSD: number): string => {
    let rate = 1;
    let currency = 'USD';
    let locale = 'en-US';

    if (language === 'ar') {
      // Exchange rate: 1 USD = 3.67 AED (approx fixed rate)
      rate = 3.67;
      currency = 'AED';
      locale = 'ar-AE';
    } else if (language === 'ja') {
      // Exchange rate: 1 USD = 150 JPY (approx)
      rate = 150;
      currency = 'JPY';
      locale = 'ja-JP';
    }
    
    // For Japanese Yen, we typically don't show decimals
    const maximumFractionDigits = currency === 'JPY' ? 0 : 2;

    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency,
      maximumFractionDigits,
    }).format(amountInUSD * rate);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, formatPrice }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};