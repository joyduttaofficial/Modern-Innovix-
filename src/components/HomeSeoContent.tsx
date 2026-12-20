import React from 'react';
import { Store, Factory, GraduationCap, HeartPulse, Landmark, Briefcase } from 'lucide-react';
import { AppLink } from './AppLink';
import { FadeIn } from './AnimatedSection';
import { BUSINESS } from '../seo/business.js';
import { useLanguage } from '../context/LanguageContext';

const INDUSTRY_ICONS = [Store, Factory, Briefcase, GraduationCap, HeartPulse, Landmark];

export const HomeSeoContent: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="it-company-jashore" className="py-16 md:py-24 bg-[#FAF6F1] border-t border-[#E3DED6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <FadeIn direction="up" className="lg:col-span-5">
          <div className="text-xs font-semibold tracking-widest text-[#273C8B] uppercase font-mono mb-3">
            {t.homeSeo.eyebrow}
          </div>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#201F1B] tracking-tight mb-5">
            {t.homeSeo.heading}
          </h2>
          <div className="space-y-4 text-base text-[#77736B] leading-relaxed">
            <p>
              {t.homeSeo.p1Before}
              {BUSINESS.address.streetAddress}
              {t.homeSeo.p1Mid1}
              <AppLink to="/services/custom-software-development" className="text-[#273C8B] underline underline-offset-2">
                {t.homeSeo.p1Link1}
              </AppLink>
              {t.homeSeo.p1Mid2}
              <AppLink to="/services/website-development" className="text-[#273C8B] underline underline-offset-2">
                {t.homeSeo.p1Link2}
              </AppLink>
              {t.homeSeo.p1Mid3}
              <AppLink to="/services/seo-services" className="text-[#273C8B] underline underline-offset-2">
                {t.homeSeo.p1Link3}
              </AppLink>
              {t.homeSeo.p1And}
              <AppLink to="/services/digital-marketing" className="text-[#273C8B] underline underline-offset-2">
                {t.homeSeo.p1Link4}
              </AppLink>
              .
            </p>
            <p>
              {t.homeSeo.p2Before}
              <AppLink to="/services/erp-software-development" className="text-[#273C8B] underline underline-offset-2">
                {t.homeSeo.p2Link1}
              </AppLink>
              ,{' '}
              <AppLink to="/services/pos-software-development" className="text-[#273C8B] underline underline-offset-2">
                {t.homeSeo.p2Link2}
              </AppLink>
              {t.homeSeo.p2And}
              <AppLink to="/services/inventory-management-software" className="text-[#273C8B] underline underline-offset-2">
                {t.homeSeo.p2Link3}
              </AppLink>
              {t.homeSeo.p2After}
            </p>
            <p>
              {t.homeSeo.p3Before}
              <AppLink to="/contact" className="text-[#273C8B] font-semibold underline underline-offset-2">
                {t.homeSeo.p3Link}
              </AppLink>
              {t.homeSeo.p3Mid}
              {BUSINESS.phoneDisplay}
              {t.homeSeo.p3After}
            </p>
          </div>
        </FadeIn>

        <FadeIn direction="up" delay={0.1} className="lg:col-span-7">
          <h3 className="font-serif-display text-2xl font-bold text-[#201F1B] mb-5">
            {t.homeSeo.industriesHeading}
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {t.homeSeo.industries.map((item, idx) => {
              const Icon = INDUSTRY_ICONS[idx] || Briefcase;
              return (
                <li key={item.name} className="bg-[#FDFDFB] border border-[#E3DED6] rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-9 h-9 rounded-lg bg-[#273C8B]/10 text-[#273C8B] flex items-center justify-center shrink-0">
                      <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold text-[#201F1B]">{item.name}</span>
                  </div>
                  <p className="text-xs text-[#77736B] leading-relaxed">{item.text}</p>
                </li>
              );
            })}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
};
