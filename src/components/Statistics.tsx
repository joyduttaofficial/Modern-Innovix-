import React from 'react';
import { useData } from '../context/DataContext';
import { useLanguage } from '../context/LanguageContext';
import { StaggerContainer, StaggerItem, CountUpNumber } from './AnimatedSection';
import { motion } from 'framer-motion';

export const Statistics: React.FC = () => {
  const { statistics } = useData();
  const { lang, localize, digits } = useLanguage();

  const visibleStats = statistics.filter((s) => s.visible);

  if (visibleStats.length === 0) return null;

  const parseStatValue = (valStr: string) => {
    const numericMatch = valStr.match(/\d+/);
    const num = numericMatch ? parseInt(numericMatch[0], 10) : 0;
    const hasPlus = valStr.includes('+');
    const hasPercent = valStr.includes('%');
    let suffix = '';
    if (hasPercent) suffix += '%';
    if (hasPlus) suffix += '+';
    return { num, suffix };
  };

  return (
    <section className="py-12 md:py-16 bg-[#FAF6F1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerContainer staggerDelay={0.15} className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 border-y border-[#E3DED6] py-10">
          {visibleStats.map((stat, index) => {
            const { num, suffix } = parseStatValue(stat.value);

            return (
              <StaggerItem key={stat.id}>
                <motion.div
                  whileHover={{ y: -3 }}
                  className={`flex flex-col ${
                    index !== visibleStats.length - 1 ? 'lg:border-r border-[#E3DED6] lg:pr-6' : ''
                  }`}
                >
                  <div className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#201F1B] mb-2 tracking-tight flex items-baseline gap-1 font-mono tabular-nums">
                    {lang === 'bn' ? (
                      <span>{digits(stat.value)}</span>
                    ) : num > 0 && !stat.value.includes('/') ? (
                      <CountUpNumber end={num} suffix={suffix} />
                    ) : (
                      <span>{stat.value}</span>
                    )}
                  </div>
                  <div className="text-sm sm:text-base font-semibold text-[#201F1B] mb-1">
                    {localize(stat.label)}
                  </div>
                  {stat.description && (
                    <div className="text-xs sm:text-sm text-[#77736B] leading-relaxed">
                      {localize(stat.description)}
                    </div>
                  )}
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
};
