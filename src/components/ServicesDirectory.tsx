import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICE_PAGES, SERVICE_GROUPS } from '../seo/servicePages.js';
import { AppLink } from './AppLink';
import { FadeIn } from './AnimatedSection';

const GROUP_LABELS: Record<string, string> = {
  Software: 'Business Software',
  Web: 'Websites & E-commerce',
  Marketing: 'Marketing, SEO & Design',
};

// Crawlable index of every service page, grouped by area.
export const ServicesDirectory: React.FC = () => (
  <section id="all-services" className="py-16 md:py-20 bg-[#FAF6F1] border-t border-[#E3DED6]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <FadeIn direction="up">
        <div className="mb-12">
          <div className="text-xs font-semibold tracking-widest text-[#1B6046] uppercase font-mono mb-3">
            ALL SERVICES
          </div>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#201F1B] tracking-tight mb-3">
            Explore our services in detail
          </h2>
          <p className="text-base text-[#77736B] max-w-2xl">
            Each page explains what the service includes, how we work, related projects and answers to common questions.
          </p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {SERVICE_GROUPS.map((group: string) => (
          <div key={group}>
            <h3 className="font-serif-display text-xl font-bold text-[#201F1B] mb-4">{GROUP_LABELS[group]}</h3>
            <ul className="space-y-3">
              {SERVICE_PAGES.filter((s: { group: string }) => s.group === group).map(
                (s: { slug: string; navTitle: string; description: string }) => (
                  <li key={s.slug}>
                    <AppLink
                      to={`/services/${s.slug}`}
                      className="group block bg-[#FDFDFB] border border-[#E3DED6] rounded-xl p-4 hover:border-[#1B6046] transition-colors"
                    >
                      <span className="flex items-center justify-between gap-2 text-sm font-semibold text-[#201F1B] group-hover:text-[#1B6046]">
                        {s.navTitle}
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
