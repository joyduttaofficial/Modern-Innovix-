import React from 'react';
import { Sparkles } from 'lucide-react';

export const MovingTicker: React.FC = () => {
  const tickerItems = [
    "WEBSITE DEVELOPMENT",
    "SOFTWARE DEVELOPMENT",
    "AI SOLUTIONS",
    "DIGITAL MARKETING",
    "SEO OPTIMIZATION",
    "GRAPHIC DESIGN",
    "WORDPRESS DEVELOPMENT",
    "CUSTOM SOFTWARE"
  ];

  // Repeat items for seamless infinite scroll loop
  const repeatedItems = [...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems];

  return (
    <div className="w-full bg-[#FDFDFB] border-y border-[#E3DED6] py-3.5 overflow-hidden select-none">
      <div className="animate-ticker flex items-center gap-8 whitespace-nowrap">
        {repeatedItems.map((item, index) => (
          <div key={index} className="flex items-center gap-8 shrink-0">
            <span className="text-xs sm:text-sm font-semibold tracking-widest text-[#201F1B] uppercase font-mono">
              {item}
            </span>
            <Sparkles className="w-3.5 h-3.5 text-[#273C8B] fill-[#273C8B]/30 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};
