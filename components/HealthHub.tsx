import React from 'react';
import { Button } from './ui/Button';
import { ArrowRight, Calendar, User, Clock } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface Article {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  date: string;
  readTime: string;
}

const HealthHub: React.FC = () => {
  const { t } = useLanguage();

  const articles: Article[] = [
    {
      id: '1',
      category: 'Nutrition Science',
      title: t('The Science of Green Lipped Mussel'),
      excerpt: t('Why this New Zealand superfood is outperforming traditional glucosamine in clinical trials for canine joint mobility.'),
      image: 'https://images.unsplash.com/photo-1625316708582-7c38734c3121?q=80&w=2670&auto=format&fit=crop',
      author: 'Dr. Emily Chen, DVM',
      date: 'Oct 12, 2023',
      readTime: '6 min read'
    },
    {
      id: '2',
      category: 'Feline Health',
      title: t('The Silent Struggle: Kidney Health in Cats'),
      excerpt: t('Early detection markers and the vital role of hydration in preserving renal function for indoor cats.'),
      image: 'https://images.unsplash.com/photo-1511044568932-338cba0fb803?q=80&w=2669&auto=format&fit=crop',
      author: 'Sarah Jenkins, Pet Nutritionist',
      date: 'Sep 28, 2023',
      readTime: '5 min read'
    },
    {
      id: '3',
      category: 'Philosophy',
      title: t('Kaizen in Pet Care'),
      excerpt: t('Applying the Japanese philosophy of continuous improvement to your pet\'s daily routine for long-term longevity.'),
      image: 'https://images.unsplash.com/photo-1599443015574-be5fe8a05783?q=80&w=2669&auto=format&fit=crop',
      author: 'Kenji Tanaka',
      date: 'Sep 15, 2023',
      readTime: '4 min read'
    },
    {
      id: '4',
      category: 'Wellness',
      title: t('Understanding the Gut-Brain Axis'),
      excerpt: t('How your dog\'s microbiome directly influences their anxiety levels and behavioral patterns.'),
      image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=2669&auto=format&fit=crop',
      author: 'Dr. Michael Ross, DVM',
      date: 'Aug 30, 2023',
      readTime: '8 min read'
    }
  ];

  return (
    <div className="animate-fadeIn">
      {/* Editorial Header */}
      <section className="bg-stone-50 py-20 px-6 border-b border-stone-200">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-forest-green text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
            {t('The ZenPet Journal')}
          </span>
          <h1 className="text-4xl md:text-5xl font-serif text-text mb-8">
            {t('The Knowledge Sanctuary')}
          </h1>
          <p className="text-stone-500 max-w-2xl mx-auto leading-relaxed text-lg">
            {t('Where veterinary science meets holistic philosophy.')}
          </p>
        </div>
      </section>

      {/* Featured Article (Hero) */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="relative rounded-sm overflow-hidden group cursor-pointer">
          <div className="aspect-[21/9] w-full relative">
            <img 
              src="https://images.unsplash.com/photo-1520697968536-4039864db597?q=80&w=2670&auto=format&fit=crop" 
              alt="Featured Article" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          </div>
          
          <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full md:w-2/3">
             <span className="bg-muted-gold text-white text-[10px] uppercase tracking-widest px-3 py-1 mb-4 inline-block">
                Editor's Choice
             </span>
             <h2 className="text-3xl md:text-4xl font-serif text-white mb-4 leading-tight group-hover:underline decoration-1 underline-offset-4">
                The Senior Pet Paradox: Why Activity Matters More as They Age
             </h2>
             <p className="text-stone-200 mb-6 hidden md:block">
                Contrary to popular belief, slowing down isn't inevitable. New research suggests that maintaining muscle mass through targeted nutrition and movement is the key to extending healthspan.
             </p>
             <div className="flex items-center gap-6 text-stone-300 text-xs tracking-wide uppercase">
                <span className="flex items-center gap-2"><User size={14} /> Dr. Sarah Miller</span>
                <span className="flex items-center gap-2"><Clock size={14} /> 10 min read</span>
             </div>
          </div>
        </div>
      </section>

      {/* Article Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-12 gap-y-16">
          {articles.map((article) => (
            <div key={article.id} className="flex flex-col group cursor-pointer">
              <div className="aspect-[16/9] overflow-hidden bg-stone-200 mb-6">
                 <img 
                   src={article.image} 
                   alt={article.title} 
                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                 />
              </div>
              
              <div className="flex flex-col">
                <div className="flex justify-between items-center mb-3">
                   <span className="text-xs font-bold text-muted-gold uppercase tracking-wider">
                     {article.category}
                   </span>
                   <span className="text-xs text-stone-400">{article.readTime}</span>
                </div>
                
                <h3 className="text-2xl font-serif text-text mb-3 leading-snug group-hover:text-forest-green transition-colors">
                  {article.title}
                </h3>
                
                <p className="text-stone-500 text-sm leading-relaxed mb-4 line-clamp-2">
                  {article.excerpt}
                </p>
                
                <div className="flex items-center justify-between border-t border-stone-100 pt-4 mt-auto">
                   <span className="text-xs text-stone-400 font-medium">By {article.author}</span>
                   <span className="text-xs text-stone-400">{article.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
           <Button variant="outline" className="min-w-[200px]">{t('Load More Articles')}</Button>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="bg-forest-green text-white py-16 px-6">
        <div className="max-w-xl mx-auto text-center">
           <h3 className="font-serif text-3xl mb-4">{t('Stay Informed')}</h3>
           <p className="text-stone-300 mb-8 font-light">
             Join 15,000+ pet parents receiving our weekly digest on nutrition and longevity.
           </p>
           <div className="flex flex-col sm:flex-row gap-2">
             <input 
               type="email" 
               placeholder={t("Enter your email")} 
               className="flex-grow px-4 py-3 bg-white/10 border border-white/20 text-white placeholder-stone-300 focus:outline-none focus:bg-white/20"
             />
             <Button className="bg-muted-gold text-white hover:bg-[#b08d4b] border-none">
               {t('Subscribe')}
             </Button>
           </div>
        </div>
      </section>
    </div>
  );
};

export default HealthHub;