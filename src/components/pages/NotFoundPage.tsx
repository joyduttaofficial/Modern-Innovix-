import React from 'react';
import { AppLink } from '../AppLink';
import { useLanguage } from '../../context/LanguageContext';

export const NotFoundPage: React.FC = () => {
  const { t, digits } = useLanguage();
  return (
    <section className="py-24 bg-[#FAF6F1]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="text-xs font-mono uppercase tracking-widest text-[#273C8B] mb-3">{digits('404')}</div>
        <h1 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#201F1B] mb-4">{t.notFound.title}</h1>
        <p className="text-base text-[#77736B] mb-8">{t.notFound.desc}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <AppLink to="/" className="px-6 py-3 rounded-full bg-[#273C8B] text-white text-sm font-semibold">{t.notFound.home}</AppLink>
          <AppLink to="/services" className="px-6 py-3 rounded-full border border-[#E3DED6] text-[#201F1B] text-sm font-semibold">{t.notFound.services}</AppLink>
          <AppLink to="/contact" className="px-6 py-3 rounded-full border border-[#E3DED6] text-[#201F1B] text-sm font-semibold">{t.notFound.contact}</AppLink>
        </div>
      </div>
    </section>
  );
};
