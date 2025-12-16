import React from 'react';
import { ArrowRight, Instagram, Facebook, Twitter } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface FooterProps {
  onNavigateShopDogs: () => void;
  onNavigateShopCats: () => void;
  onNavigateBundles: () => void;
  onNavigateHealthHub: () => void;
  onNavigatePhilosophy: () => void;
  onNavigateLegal: () => void;
  onNavigatePerformance: () => void;
  onNavigateGiftCards: () => void;
}

const Footer: React.FC<FooterProps> = ({
  onNavigateShopDogs,
  onNavigateShopCats,
  onNavigateBundles,
  onNavigateHealthHub,
  onNavigatePhilosophy,
  onNavigateLegal,
  onNavigatePerformance,
  onNavigateGiftCards
}) => {
  const { t } = useLanguage();

  const handleLink = (e: React.MouseEvent, action: () => void) => {
     e.preventDefault();
     action();
  };

  const preventDefault = (e: React.MouseEvent) => {
    e.preventDefault();
  }

  return (
    <footer className="bg-background pt-24 pb-8 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          
          {/* Brand Column */}
          <div className="md:col-span-1">
            <a href="#" className="font-serif text-2xl font-bold tracking-wider text-text block mb-6">
              ZENPET<span className="font-normal text-muted-gold">.</span>
            </a>
            <p className="text-stone-500 text-sm leading-relaxed mb-6">
              {t("Elevating pet nutrition through science and nature. Japanese minimalist principles applied to modern animal wellness.")}
            </p>
            <div className="flex gap-4">
              <a href="#" onClick={preventDefault} className="text-stone-400 hover:text-forest-green transition-colors"><Instagram size={20} /></a>
              <a href="#" onClick={preventDefault} className="text-stone-400 hover:text-forest-green transition-colors"><Facebook size={20} /></a>
              <a href="#" onClick={preventDefault} className="text-stone-400 hover:text-forest-green transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Links Column 1 */}
          <div>
            <h4 className="font-serif text-lg text-text mb-6">{t('Shop')}</h4>
            <ul className="space-y-4">
              <li><a href="#" onClick={(e) => handleLink(e, onNavigateShopDogs)} className="text-stone-500 hover:text-muted-gold text-sm transition-colors">{t('For Dogs')}</a></li>
              <li><a href="#" onClick={(e) => handleLink(e, onNavigateShopCats)} className="text-stone-500 hover:text-muted-gold text-sm transition-colors">{t('For Cats')}</a></li>
              <li><a href="#" onClick={(e) => handleLink(e, onNavigateBundles)} className="text-stone-500 hover:text-muted-gold text-sm transition-colors">{t('Bundles')}</a></li>
              <li><a href="#" onClick={(e) => handleLink(e, onNavigateGiftCards)} className="text-stone-500 hover:text-muted-gold text-sm transition-colors">{t('Gift Cards')}</a></li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div>
            <h4 className="font-serif text-lg text-text mb-6">{t('Philosophy')}</h4>
            <ul className="space-y-4">
              <li><a href="#" onClick={(e) => handleLink(e, onNavigatePhilosophy)} className="text-stone-500 hover:text-muted-gold text-sm transition-colors">{t('Our Science')}</a></li>
              <li><a href="#" onClick={(e) => handleLink(e, onNavigatePhilosophy)} className="text-stone-500 hover:text-muted-gold text-sm transition-colors">{t('Sourcing Transparency')}</a></li>
              <li><a href="#" onClick={(e) => handleLink(e, onNavigatePhilosophy)} className="text-stone-500 hover:text-muted-gold text-sm transition-colors">{t('Sustainability')}</a></li>
              <li><a href="#" onClick={(e) => handleLink(e, onNavigateHealthHub)} className="text-stone-500 hover:text-muted-gold text-sm transition-colors">{t('Health Hub')}</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-lg text-text mb-6">{t('Join the Circle')}</h4>
            <p className="text-stone-500 text-sm mb-4">{t('Wellness tips and exclusive rituals for your companion.')}</p>
            <form className="flex border-b border-stone-300 pb-2 focus-within:border-forest-green transition-colors" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder={t("Email address")} 
                className="bg-transparent flex-grow outline-none text-text placeholder-stone-400 text-sm text-start"
              />
              <button type="submit" className="text-forest-green hover:text-muted-gold transition-colors">
                <ArrowRight size={20} className="rtl:rotate-180" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-stone-200 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-400 gap-4">
          <div className="flex flex-col md:flex-row gap-4 items-center">
             <span>&copy; 2024 ZENPET NUTRITION. {t('All rights reserved.')}</span>
          </div>
          <div className="flex gap-6">
            <a href="#" onClick={(e) => handleLink(e, onNavigateLegal)} className="hover:text-text transition-colors">{t('Privacy')}</a>
            <a href="#" onClick={(e) => handleLink(e, onNavigateLegal)} className="hover:text-text transition-colors">{t('Terms')}</a>
          </div>
        </div>

        {/* Future Expansion Teaser (Subtle) */}
        <div className="mt-12 text-center opacity-60">
            <a href="#" onClick={(e) => handleLink(e, onNavigatePerformance)} className="text-[10px] uppercase tracking-[0.2em] text-stone-300 hover:text-muted-gold transition-colors">
                {t('Coming Soon: Performance Division (Camels & Falcons)')}
            </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;