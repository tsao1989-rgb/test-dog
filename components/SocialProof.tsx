import React from 'react';
import { Quote } from 'lucide-react';

const SocialProof: React.FC = () => {
  return (
    <section className="bg-white py-24 border-y border-stone-100">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <Quote size={48} className="text-muted-gold/30 mx-auto mb-8 fill-current" />
        
        <blockquote className="font-serif text-2xl md:text-4xl leading-relaxed text-text mb-8">
          "After 3 months on the Joint Ritual, Kenji is running again. Truly grateful for the noticeable difference."
        </blockquote>
        
        <cite className="not-italic flex flex-col items-center">
          <span className="font-medium text-text tracking-wide">— Sarah K.</span>
          <span className="text-xs text-stone-400 mt-1 uppercase tracking-widest">Verified Buyer</span>
        </cite>
      </div>
    </section>
  );
};

export default SocialProof;