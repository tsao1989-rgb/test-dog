import React from 'react';
import { Search as SearchIcon, ArrowRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface SearchProps {
  onProductClick?: (id: string) => void;
}

const Search: React.FC<SearchProps> = ({ onProductClick }) => {
  const { t, formatPrice } = useLanguage();

  return (
    <div className="animate-fadeIn pt-32 pb-24 min-h-screen bg-background px-6">
       <div className="max-w-3xl mx-auto">
          <div className="relative border-b-2 border-stone-200 focus-within:border-muted-gold transition-colors mb-12">
             <SearchIcon className="absolute top-1/2 -translate-y-1/2 left-0 text-stone-400" size={24} />
             <input 
               type="text" 
               placeholder={t("Search") + " products, ingredients, or articles..."}
               className="w-full bg-transparent py-4 pl-10 text-xl md:text-2xl font-serif focus:outline-none"
               autoFocus
             />
          </div>
          
          <div className="space-y-12">
             <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-6">Popular Searches</h3>
                <div className="flex flex-wrap gap-3">
                   {['Joint Support', 'Probiotics', 'Salmon Oil', 'Senior Dog', 'Kidney Health'].map(term => (
                      <button key={term} className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-sm text-stone-600 rounded-sm transition-colors">
                         {term}
                      </button>
                   ))}
                </div>
             </div>
             
             <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-6">Suggested Products</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div 
                      className="flex gap-4 items-center group cursor-pointer"
                      onClick={() => onProductClick && onProductClick('mobility')}
                    >
                       <div className="w-16 h-16 bg-stone-200">
                          <img src="https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=2524&auto=format&fit=crop" className="w-full h-full object-cover" alt="Mobility Chews" />
                       </div>
                       <div>
                          <h4 className="font-serif group-hover:text-muted-gold transition-colors">Mobility Harmony Chews</h4>
                          <span className="text-sm text-stone-500">{formatPrice(58.00)}</span>
                       </div>
                    </div>
                    <div 
                      className="flex gap-4 items-center group cursor-pointer"
                      onClick={() => onProductClick && onProductClick('digestion')}
                    >
                       <div className="w-16 h-16 bg-stone-200">
                          <img src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2670&auto=format&fit=crop" className="w-full h-full object-cover" alt="Digestion Powder" />
                       </div>
                       <div>
                          <h4 className="font-serif group-hover:text-muted-gold transition-colors">Velvet Digestion Powder</h4>
                          <span className="text-sm text-stone-500">{formatPrice(46.00)}</span>
                       </div>
                    </div>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};

export default Search;