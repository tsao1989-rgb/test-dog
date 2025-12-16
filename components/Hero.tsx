import React from 'react';
import { Button } from './ui/Button';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface HeroProps {
  onQuizStart?: () => void;
  onExplore?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onQuizStart, onExplore }) => {
  const { t } = useLanguage();

  return (
    <section className="relative w-full h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full z-0">
        <img 
          src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=2669&auto=format&fit=crop" 
          alt="Woman hugging a happy dog in a field" 
          className="w-full h-full object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-stone-900/10 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl px-6 animate-fadeUp">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-6 drop-shadow-sm leading-tight">
          {t('Harmonious Health,')}<br />
          <span className="italic">{t('Scientifically Formulated.')}</span>
        </h1>
        
        <p className="text-stone-100 text-lg md:text-xl font-light tracking-wide mb-10 max-w-2xl mx-auto drop-shadow-md">
          {t("Pure ingredients and tailored nutrition for your companion's longevity.")}
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="primary" size="lg" className="shadow-xl border border-white/20" onClick={onQuizStart}>
            {t('Start 30s Health Quiz')}
          </Button>
          <Button variant="text" className="text-white hover:text-stone-200 mt-2 sm:mt-0 flex items-center gap-2" onClick={onExplore}>
            {t('Explore Collection')} <ChevronRight size={16} className="rtl:rotate-180" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;