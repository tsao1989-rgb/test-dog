import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, User, Globe, Menu, X, Check } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface HeaderProps {
  onNavigateHome: () => void;
  onNavigateShopDogs: () => void;
  onNavigateShopCats: () => void;
  onNavigateBundles: () => void;
  onNavigateHealthHub: () => void;
  onNavigateCart: () => void;
  onNavigateAccount: () => void;
  onNavigateSearch: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  onNavigateHome, 
  onNavigateShopDogs, 
  onNavigateShopCats, 
  onNavigateBundles,
  onNavigateHealthHub,
  onNavigateCart,
  onNavigateAccount,
  onNavigateSearch
}) => {
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, action: () => void) => {
    e.preventDefault();
    action();
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { label: t('Shop Dogs'), action: onNavigateShopDogs },
    { label: t('Shop Cats'), action: onNavigateShopCats },
    { label: t('Bundles'), action: onNavigateBundles },
    { label: t('Health Hub'), action: onNavigateHealthHub },
  ];

  // Dynamic text color based on scroll state
  // On hero (not scrolled): White text
  // On background (scrolled) or mobile menu open: Dark text
  const textColorClass = isScrolled || isMobileMenuOpen ? 'text-text' : 'text-white';
  const hoverColorClass = isScrolled || isMobileMenuOpen ? 'hover:text-muted-gold' : 'hover:text-stone-200';

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled || isMobileMenuOpen
          ? 'bg-background/95 backdrop-blur-sm border-stone-200 py-2 shadow-sm' 
          : 'bg-transparent border-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Mobile Menu Button */}
        <button 
          className={`md:hidden ${textColorClass} ${hoverColorClass}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.label} 
              href="#"
              onClick={(e) => handleNavClick(e, link.action)}
              className={`text-xs uppercase tracking-widest ${textColorClass} ${hoverColorClass} transition-colors font-medium`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Logo */}
        <div className="absolute left-1/2 transform -translate-x-1/2">
          <a 
            href="#" 
            onClick={(e) => handleNavClick(e, onNavigateHome)}
            className="block cursor-pointer group"
          >
            <h1 className={`font-serif text-2xl font-bold tracking-wider ${textColorClass} transition-colors`}>
              ZENPET<span className={`font-normal ${isScrolled || isMobileMenuOpen ? 'text-muted-gold' : 'text-stone-300'}`}>.</span>
            </h1>
          </a>
        </div>

        {/* Utility Icons */}
        <div className="flex items-center gap-4 md:gap-6">
          <button 
            onClick={onNavigateSearch}
            className={`${textColorClass} ${hoverColorClass} transition-colors hidden sm:block`}
          >
            <span className="sr-only">{t('Search')}</span>
            <Search size={20} strokeWidth={1.5} />
          </button>
          
          {/* Language Switcher */}
          <div className="relative">
            <button 
              className={`${textColorClass} ${hoverColorClass} transition-colors flex items-center gap-1 focus:outline-none`}
              onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
            >
              <Globe size={18} strokeWidth={1.5} />
              <span className="text-[10px] font-medium pt-0.5 uppercase">{language}</span>
            </button>

            {isLangMenuOpen && (
              <div className="absolute top-full right-0 rtl:left-0 rtl:right-auto mt-4 w-32 bg-white border border-stone-200 shadow-lg rounded-sm py-1 animate-fadeIn z-50">
                <button 
                  onClick={() => { setLanguage('en'); setIsLangMenuOpen(false); }}
                  className="w-full text-left rtl:text-right px-4 py-2 text-xs hover:bg-stone-50 flex items-center justify-between group"
                >
                  <span className={language === 'en' ? 'font-medium text-text' : 'text-stone-500'}>English</span>
                  {language === 'en' && <Check size={12} className="text-muted-gold" />}
                </button>
                <button 
                  onClick={() => { setLanguage('ja'); setIsLangMenuOpen(false); }}
                  className="w-full text-left rtl:text-right px-4 py-2 text-xs hover:bg-stone-50 flex items-center justify-between group"
                >
                  <span className={language === 'ja' ? 'font-medium text-text' : 'text-stone-500'}>日本語</span>
                  {language === 'ja' && <Check size={12} className="text-muted-gold" />}
                </button>
                <button 
                  onClick={() => { setLanguage('ar'); setIsLangMenuOpen(false); }}
                  className="w-full text-left rtl:text-right px-4 py-2 text-xs hover:bg-stone-50 flex items-center justify-between group"
                >
                  <span className={language === 'ar' ? 'font-medium text-text' : 'text-stone-500'}>العربية</span>
                  {language === 'ar' && <Check size={12} className="text-muted-gold" />}
                </button>
              </div>
            )}
          </div>

          <button 
            onClick={onNavigateAccount}
            className={`${textColorClass} ${hoverColorClass} transition-colors hidden sm:block`}
          >
            <User size={20} strokeWidth={1.5} />
          </button>

          <button 
            onClick={onNavigateCart}
            className={`${textColorClass} ${hoverColorClass} transition-colors relative`}
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="absolute -top-1 -right-1.5 rtl:-left-1.5 rtl:right-auto flex h-4 w-4 items-center justify-center rounded-full bg-forest-green text-[9px] text-white">
              2
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-stone-200 shadow-lg py-8 px-6 flex flex-col items-center space-y-6 animate-fadeIn">
          {navLinks.map((link) => (
            <a 
              key={link.label} 
              href="#"
              onClick={(e) => handleNavClick(e, link.action)}
              className="text-sm uppercase tracking-widest text-text hover:text-muted-gold"
            >
              {link.label}
            </a>
          ))}
          <div className="h-px w-12 bg-stone-300 my-4"></div>
          <button onClick={() => { onNavigateAccount(); setIsMobileMenuOpen(false); }} className="text-sm text-text hover:text-muted-gold">{t('Account')}</button>
          <button onClick={() => { onNavigateSearch(); setIsMobileMenuOpen(false); }} className="text-sm text-text hover:text-muted-gold">{t('Search')}</button>
          <button onClick={() => { onNavigateCart(); setIsMobileMenuOpen(false); }} className="text-sm text-text hover:text-muted-gold">Cart (2)</button>
        </div>
      )}
    </header>
  );
};

export default Header;