import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICE_PAGES, SERVICE_GROUPS } from '../seo/servicePages.js';
import { AppLink } from './AppLink';
import { FadeIn } from './AnimatedSection';
import { useLanguage } from '../context/LanguageContext';
import { SERVICE_GROUP_LABELS } from '../i18n/translations';

export const ServicesDirectory: React.FC = () => {
  const { lang, t, localize } = useLanguage();
  const groupLabels = SERVICE_GROUP_LABELS[lang] as Record<string, string>;

  return (
    <section id="all-services" className="py-16 md:py-20 bg-[#FAF6F1] border-t border-[#E3DED6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn direction="up">
          <div className="mb-12">
            <div className="text-xs font-semibold tracking-widest text-[#273C8B] uppercase font-mono mb-3">
              {t.directory.eyebrow}
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#201F1B] tracking-tight mb-3">
              {t.directory.heading}
            </h2>
            <p className="text-base text-[#77736B] max-w-2xl">
              {t.directory.subtitle}
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SERVICE_GROUPS.map((group: string) => (
            <div key={group}>
              <h3 className="font-serif-display text-xl font-bold text-[#201F1B] mb-4">
                {groupLabels[group] || group}
              </h3>
              <ul className="space-y-3">
                {SERVICE_PAGES.filter((s: { group: string }) => s.group === group).map(
                  (s: { slug: string; navTitle: string; description: string }) => (
                    <li key={s.slug}>
                      <AppLink
                        to={`/services/${s.slug}`}
                        className="group block bg-[#FDFDFB] border border-[#E3DED6] rounded-xl p-4 hover:border-[#273C8B] transition-colors"
                      >
                        <span className="flex items-center justify-between gap-2 text-sm font-semibold text-[#201F1B] group-hover:text-[#273C8B]">
                          {localize(s.navTitle)}
                          <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                        <span className="block mt-1 text-xs text-[#77736B] leading-relaxed line-clamp-2">{s.description}</span>
                      </AppLink>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
