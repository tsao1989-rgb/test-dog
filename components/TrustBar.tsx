import React from 'react';
import { Beaker, Leaf, Stethoscope } from 'lucide-react';

interface TrustBarProps {
  onNavigatePhilosophy?: () => void;
}

const TrustBar: React.FC<TrustBarProps> = ({ onNavigatePhilosophy }) => {
  const items = [
    { icon: Beaker, text: 'Backed by Science' },
    { icon: Leaf, text: 'Transparent Sourcing' },
    { icon: Stethoscope, text: 'Vet Recommended' },
  ];

  return (
    <section className="w-full bg-background border-b border-stone-200 py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-24">
          {items.map((item, index) => (
            <div 
               key={index} 
               className="flex items-center gap-3 text-forest-green group cursor-pointer"
               onClick={onNavigatePhilosophy}
            >
              <div className="p-2 rounded-full border border-forest-green/20 group-hover:bg-forest-green/5 transition-colors">
                <item.icon size={20} strokeWidth={1.5} />
              </div>
              <span className="text-sm font-medium tracking-wide text-text uppercase group-hover:text-muted-gold transition-colors">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;