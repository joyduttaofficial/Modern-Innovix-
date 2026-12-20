import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { useLanguage } from '../context/LanguageContext';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeIn, StaggerContainer, StaggerItem } from './AnimatedSection';

export const FaqSection: React.FC = () => {
  const { faqs } = useData();
  const { t, localize } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id || null);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-16 md:py-24 bg-[#FAF6F1] border-t border-[#E3DED6]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <FadeIn direction="up">
          <div className="text-center mb-16">
            <div className="text-xs font-semibold tracking-widest text-[#273C8B] uppercase font-mono mb-3">
              {t.faq.eyebrow}
            </div>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#201F1B] tracking-tight mb-4">
              {t.faq.titleStart}
              <span className="font-serif-display italic text-[#273C8B]">{t.faq.titleAccent}</span>
            </h2>
            <p className="text-base sm:text-lg text-[#77736B]">
              {t.faq.subtitle}
            </p>
          </div>
        </FadeIn>

        {/* Accordion List */}
        <StaggerContainer staggerDelay={0.08} className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <StaggerItem key={faq.id}>
                <div className="bg-[#FDFDFB] border border-[#E3DED6] rounded-2xl overflow-hidden transition-colors duration-200 hover:border-[#273C8B]/50">
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left p-6 flex items-center justify-between gap-4 font-serif-display text-lg sm:text-xl font-bold text-[#201F1B] hover:text-[#273C8B] transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-[#273C8B] shrink-0" />
                      <span>{localize(faq.question)}</span>
                    </span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${
                        isOpen ? 'bg-[#273C8B] text-white' : 'bg-[#273C8B]/10 text-[#273C8B]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.21, 0.47, 0.32, 0.98] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-4 text-sm sm:text-base text-[#77736B] leading-relaxed border-t border-[#E3DED6]/40 mt-1">
                          {localize(faq.answer)}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

      </div>
    </section>
  );
};
